# jvs-excel-ui

`jvs-excel-ui` 是一个基于 Vue 3 + Element Plus + UniverJS (`@univerjs/*`) 开发的在线电子表格组件库，支持 `.xlsx` / `.xls` / `.csv` 文件导入导出、公式计算、数字格式化、筛选排序、条件格式、数据验证、超链接、浮动/单元格图片与协同编辑能力。

## 📦 安装

```bash
npm install jvs-excel-ui
# 或使用 yarn
yarn add jvs-excel-ui
# 或使用 pnpm
pnpm add jvs-excel-ui
```

## 🚀 快速上手

### 1. 全局注册（Plugin 模式）

在项目的全局入口文件（`main.ts`）中引入并注册：

```typescript
import { createApp } from 'vue';
import App from './App.vue';

import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';

import JvsExcelUi from 'jvs-excel-ui';
import 'jvs-excel-ui/style.css';

const app = createApp(App);
app.use(ElementPlus);
app.use(JvsExcelUi); // 注册全局组件 <JvsExcel />
app.mount('#app');
```

### 2. 按需引入组件

```vue
<template>
  <div class="excel-container">
    <JvsExcel
      ref="excelRef"
      :workbookData="workbookData"
      :isEdit="true"
      :uploadImage="handleUploadImage"
      @ready="onReady"
      @newChanges="onNewChanges"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { JvsExcel, type JvsExcelExpose } from 'jvs-excel-ui';
import 'jvs-excel-ui/style.css';

const excelRef = ref<JvsExcelExpose | null>(null);
const workbookData = ref<Record<string, any> | undefined>(undefined);

const onReady = (univerAPI: any, univer: any) => {
  console.log('JVS-Excel 已就绪:', univerAPI, univer);
};

const onNewChanges = (commands: any[]) => {
  console.log('工作簿变更:', commands);
};

const handleUploadImage = async (file: File): Promise<string> => {
  return URL.createObjectURL(file);
};
</script>

<style scoped>
.excel-container {
  width: 100vw;
  height: 100vh;
  margin: 0;
  padding: 0;
  overflow: hidden;
}
</style>
```

## 🛠️ 常用 Props 配置

| 属性名 | 类型 | 默认值 | 说明 |
| :--- | :---: | :---: | :--- |
| `workbookData` | `Record<string, any>` | `undefined` | 工作簿初始 JSON 快照数据（Univer `IWorkbookData`） |
| `fileContent` | `ExcelInputSource` | `undefined` | 传入 `.xlsx` / `.xls` / `.csv` 文件内容（`File` / `Blob` / `ArrayBuffer` / Base64 / JSON）自动解析 |
| `fileUrl` | `string` | `undefined` | 远程或本地 Excel 文件 URL 地址 |
| `id` | `string` | `'jvs-excel'` | 实例唯一标识 |
| `isEdit` | `boolean` | `true` | 是否可编辑模式（`false` 时隐藏顶部工具栏并进入只读模式） |
| `readonly` | `boolean` | `false` | 是否强制只读 |
| `locale` | `'zh-CN' \| 'en-US'` | `'zh-CN'` | 界面语言 |
| `uploadImage` | `(file: File) => Promise<string>` | `undefined` | 自定义图片上传钩子，返回图片 URL |

## 🔌 常用 Expose API 方法

通过 `ref` 获取组件实例后可调用以下方法：

- `getData(isEnd?: boolean): Record<string, any> | undefined` — 获取当前工作簿完整 JSON 快照数据
- `setData(newWorkbookData?: Record<string, any>): Promise<void>` — 动态设置/重载工作簿 JSON 快照数据
- `importExcelFile(source, fileName?): Promise<Record<string, any>>` — 导入并渲染 `.xlsx` / `.xls` / `.csv` 文件
- `exportExcelFile(fileName?, download?): Promise<Blob>` — 导出并下载标准 `.xlsx` 文件
- `forceCommitEdit(): Promise<void>` — 强制提交当前正在编辑的单元格
- `getUniverAPI()` / `getUniver()` — 获取底层 Univer Facade API 与核心实例
- `getActiveWorkbook()` / `getActiveSheet()` — 获取当前激活的工作簿与工作表实例
