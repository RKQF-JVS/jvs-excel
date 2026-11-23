<template>
  <div class="excel-container">
    <JvsExcel
      ref="excelRef"
      :workbookData="initialWorkbookData"
      :isEdit="true"
      :uploadImage="handleUploadImage"
      @ready="onReady"
      @newChanges="onNewChanges"
      @commandExecuted="onCommandExecuted"
      @univerCellChange="onCellChange"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, toRaw } from 'vue';
import { JvsExcel, type JvsExcelExpose } from 'jvs-excel-ui';
import {
  readExcelSnapshotFromLocalStorageSync,
  loadExcelSnapshotFromBrowser,
  saveExcelSnapshotToBrowser,
  flushExcelSnapshotOnUnload,
  blobToPersistentDataUrl,
  type PersistedExcelSnapshot
} from '../utils/excelBrowserStorage';

const cachedInitial = typeof window !== 'undefined' ? readExcelSnapshotFromLocalStorageSync() : null;

const excelRef = ref<JvsExcelExpose | null>(null);
const initialWorkbookData = ref<Record<string, any> | undefined>(cachedInitial?.workbookData);

let isRestoring = true;
let saveTimer: ReturnType<typeof setTimeout> | null = null;

const NON_DIRTY_COMMANDS = new Set([
  'sheet.operation.set-selections',
  'sheet.operation.set-scroll',
  'sheet.operation.set-activate-cell-edit',
  'sheet.operation.set-zoom-ratio',
  'doc.operation.set-selections'
]);

function buildCurrentSnapshot(isEnd = false): PersistedExcelSnapshot | null {
  if (!excelRef.value) return null;
  const rawData = excelRef.value.getData(isEnd);
  if (!rawData || typeof rawData !== 'object') return null;

  const workbookData = JSON.parse(JSON.stringify(toRaw(rawData)));
  const fileName = workbookData.name || cachedInitial?.fileName || '未命名工作簿';

  return {
    version: 1,
    updatedAt: Date.now(),
    fileName,
    workbookData
  };
}

async function persistNow(isEnd = false) {
  if (isRestoring || !excelRef.value) return;
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  const snapshot = buildCurrentSnapshot(isEnd);
  if (!snapshot) return;
  await saveExcelSnapshotToBrowser(snapshot);
}

function schedulePersist(delay = 350) {
  if (isRestoring || !excelRef.value) return;
  if (saveTimer) {
    clearTimeout(saveTimer);
  }
  saveTimer = setTimeout(() => {
    saveTimer = null;
    void persistNow(false);
  }, delay);
}

const onReady = async () => {
  isRestoring = true;
  try {
    const latestSnapshot = await loadExcelSnapshotFromBrowser();
    if (
      latestSnapshot &&
      latestSnapshot.workbookData &&
      (!cachedInitial || latestSnapshot.updatedAt > (cachedInitial.updatedAt || 0))
    ) {
      await excelRef.value?.setData(latestSnapshot.workbookData);
    }
  } catch (err) {
    console.warn('[jvs-excel-demo] 恢复浏览器本地工作簿数据失败:', err);
  } finally {
    setTimeout(() => {
      isRestoring = false;
    }, 200);
  }
};

const onNewChanges = () => {
  schedulePersist(250);
};

const onCellChange = () => {
  schedulePersist(300);
};

const onCommandExecuted = (command?: any) => {
  if (!command || isRestoring) return;
  const id: string = command.id || '';
  if (NON_DIRTY_COMMANDS.has(id)) return;

  if (
    command.type === 2 ||
    id.startsWith('sheet.command.') ||
    id.startsWith('sheet.mutation.') ||
    id === 'univer.command.undo' ||
    id === 'univer.command.redo'
  ) {
    schedulePersist(400);
  }
};

// 自定义图片上传：转为 Base64 DataURL 存入工作簿快照，刷新浏览器后图片依然有效
const handleUploadImage = async (file: File): Promise<string> => {
  try {
    return await blobToPersistentDataUrl(file);
  } catch {
    return URL.createObjectURL(file);
  }
};

const handleKeyDown = async (event: KeyboardEvent) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
    event.preventDefault();
    if (isRestoring || !excelRef.value) return;
    await excelRef.value.forceCommitEdit();
    excelRef.value.flushCommandList();
    await persistNow(true);
  }
};

const handleBeforeUnload = () => {
  if (isRestoring || !excelRef.value) return;
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  const snapshot = buildCurrentSnapshot(true);
  if (snapshot) {
    flushExcelSnapshotOnUnload(snapshot);
  }
};

const handleVisibilityChange = () => {
  if (document.visibilityState === 'hidden') {
    handleBeforeUnload();
  }
};

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('beforeunload', handleBeforeUnload);
  document.addEventListener('visibilitychange', handleVisibilityChange);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeyDown);
  window.removeEventListener('beforeunload', handleBeforeUnload);
  document.removeEventListener('visibilitychange', handleVisibilityChange);
  handleBeforeUnload();
});
</script>

<style scoped>
.excel-container {
  width: 100%;
  height: 100vh;
  overflow: hidden;
}

.excel-container > * {
  height: 100%;
  width: 100%;
}
</style>
