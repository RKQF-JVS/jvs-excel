# JVS-Excel Demo

这是一个基于 Vue 3 + TypeScript + Vite 构建的 **jvs-excel-ui** 插件集成示例项目。

## 项目特点

- **开箱即用**：集成 `jvs-excel-ui` 在线电子表格插件（基于 UniverJS 构建），内置公式计算、条件格式、数据验证、排序筛选、图片插入、查找替换与多工作表管理。
- **浏览器本地持久化（隔离存储）**：内置独立的 `excelBrowserStorage`（基于 `IndexedDB` + `localStorage` 双层存储，使用专属命名空间 `jvs_excel_demo_standalone_*`），自动将编辑的表格数据与上传的图片持久化到当前浏览器，且不与 `jvs-excel-ui` 自身存储冲突。
- **全屏适配**：电子表格编辑器直接占满全屏视口，无多余外部顶部栏。

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

项目默认运行在 `http://localhost:10013`。

## 核心配置说明

### 全局引入 (main.ts)

项目在 `main.ts` 中完成了以下配置：
- 引入 `jvs-excel-ui` 核心插件及 `jvs-excel-ui/style.css` 样式。
- 引入 `Element Plus` 组件库与样式。

## 许可证

本项目遵循 MIT 协议。
