/**
 * 独立于 jvs-excel-ui 内部存储的专属命名空间
 * jvs-excel-ui 内部使用的是:
 * - localStorage: 'jvs_excel_standalone_workbook_v1'
 * - IndexedDB: 'JvsExcelStandaloneDB' (store: 'workbooks', key: 'current_workbook')
 *
 * 本项目使用独立的 IndexedDB 数据库与专属前缀的 localStorage Key，互不干扰。
 */
const DB_NAME = 'jvs_excel_demo_standalone_db_v1';
const DB_VERSION = 1;
const STORE_NAME = 'demo_excel_workspace';
const RECORD_KEY = 'current_excel_workbook';
const LOCAL_STORAGE_KEY = 'jvs_excel_demo_standalone_workbook_v1';

export interface PersistedExcelSnapshot {
  version: number;
  updatedAt: number;
  fileName: string;
  workbookData: Record<string, any>;
}

let dbPromise: Promise<IDBDatabase | null> | null = null;

function openStorageDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !window.indexedDB) {
    return Promise.resolve(null);
  }
  if (dbPromise) {
    return dbPromise;
  }

  dbPromise = new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };

      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => {
          db.close();
          dbPromise = null;
        };
        resolve(db);
      };

      request.onerror = () => {
        console.warn('[jvs-excel-demo] IndexedDB 打开失败，将降级使用 localStorage:', request.error);
        dbPromise = null;
        resolve(null);
      };
    } catch (err) {
      console.warn('[jvs-excel-demo] IndexedDB 初始化异常:', err);
      dbPromise = null;
      resolve(null);
    }
  });

  return dbPromise;
}

function readFromIndexedDb(): Promise<PersistedExcelSnapshot | null> {
  return openStorageDb().then((db) => {
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(RECORD_KEY);

        req.onsuccess = () => {
          const val = req.result;
          if (val && typeof val === 'object' && val.workbookData && typeof val.workbookData === 'object') {
            resolve(val as PersistedExcelSnapshot);
          } else {
            resolve(null);
          }
        };

        req.onerror = () => {
          resolve(null);
        };
      } catch {
        resolve(null);
      }
    });
  });
}

function writeToIndexedDb(snapshot: PersistedExcelSnapshot): Promise<boolean> {
  return openStorageDb().then((db) => {
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(snapshot, RECORD_KEY);

        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
        tx.onabort = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  });
}

export function readExcelSnapshotFromLocalStorageSync(): PersistedExcelSnapshot | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && parsed.workbookData && typeof parsed.workbookData === 'object') {
      return parsed as PersistedExcelSnapshot;
    }
  } catch (err) {
    console.warn('[jvs-excel-demo] 读取 localStorage 缓存失败:', err);
  }
  return null;
}

function writeToLocalStorageSync(snapshot: PersistedExcelSnapshot): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return false;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(snapshot));
    return true;
  } catch {
    // 当工作簿内含大量高清 Base64 图片超出 localStorage 5MB 配额时静默忽略，由 IndexedDB 承载全量数据
    return false;
  }
}

/**
 * 保存 Excel 工作簿快照至当前浏览器（IndexedDB + localStorage 双保险，命名空间隔离）
 */
export async function saveExcelSnapshotToBrowser(snapshot: PersistedExcelSnapshot): Promise<void> {
  writeToLocalStorageSync(snapshot);
  await writeToIndexedDb(snapshot);
}

/**
 * 页面卸载前的同步冲刷保存
 */
export function flushExcelSnapshotOnUnload(snapshot: PersistedExcelSnapshot): void {
  writeToLocalStorageSync(snapshot);
  void writeToIndexedDb(snapshot);
}

/**
 * 从当前浏览器读取最新的 Excel 工作簿快照
 */
export async function loadExcelSnapshotFromBrowser(): Promise<PersistedExcelSnapshot | null> {
  const [idbSnapshot, lsSnapshot] = await Promise.all([
    readFromIndexedDb(),
    Promise.resolve(readExcelSnapshotFromLocalStorageSync())
  ]);

  if (idbSnapshot && lsSnapshot) {
    const idbTime = Number(idbSnapshot.updatedAt || 0);
    const lsTime = Number(lsSnapshot.updatedAt || 0);
    if (lsTime > idbTime) {
      void writeToIndexedDb(lsSnapshot);
      return lsSnapshot;
    }
    return idbSnapshot;
  }

  return idbSnapshot || lsSnapshot || null;
}

/**
 * 将上传的图片 File / Blob 转为可持久化的 Base64 DataURL（避免 blob: URL 在刷新页面后失效）
 */
export function blobToPersistentDataUrl(fileOrBlob: File | Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('FileReader 未返回有效的 DataURL 字符串'));
      }
    };
    reader.onerror = () => {
      reject(reader.error || new Error('读取文件为 DataURL 失败'));
    };
    reader.readAsDataURL(fileOrBlob);
  });
}
