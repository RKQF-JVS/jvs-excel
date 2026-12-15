# JVS-Excel Demo

这是一个基于 Vue 3 + TypeScript + Vite 构建的 **jvs-excel-ui** 插件集成示例项目，对标 Excel、飞书表格、金山文档在线表格，基于浏览器实现类Excel的在线编辑能力，是 JVS 低代码生态配套核心组件。
支持嵌入业务系统、表单页面、台账管理、报表填报、数据录入场景，可直接用于【进货台账、入库单、统计报表、业务明细】等业务单据。

## 项目特点
JVS-Excel 是开源、可二次开发的在线 Web 表格引擎，无需本地安装 Office，浏览器直接打开即可编辑表格。
面向政企、企业内部业务系统，重点解决**业务台账在线填报、数据批量录入、在线公式计算、数据格式化、条件规则**等场景，和 JVS 低代码平台深度打通，也支持独立集成到任意前端系统。


## 🖼️ 功能预览
![输入图片说明](public/1.png)
![输入图片说明](public/2.png)
![输入图片说明](public/3.png)
![输入图片说明](public/4.png)
![输入图片说明](public/5.png)
![输入图片说明](public/6.png)

## 🛠️ 技术栈
- 前端：Web 原生 + 自研表格渲染引擎（不重度依赖第三方Excel内核，自主可控，适合国产化、政企项目）
- 配套生态：JVS 低代码平台（可独立使用，也可和低代码表单、流程引擎联动）
- 部署方式：前后端分离部署，支持私有化部署、内网离线使用
- 适配：Chrome、Edge 等主流现代浏览器

## 🚀 快速体验
1. 在线演示地址：【填写你的演示地址，例如：https://Excel.bctools.cn】
2. 私有化部署：参考仓库内 `deploy.md` 部署文档
3. 集成方式：提供组件SDK，支持嵌入 Vue / React 等前端项目

## 📌 典型使用场景
- 各类监管台账：食品进货台账、安全巡检台账、设备维保记录
- 企业内部报表：入库明细、费用报销表、物料统计
- 低代码平台配套填报组件：业务单据在线填写、多人协同录入
- 数据收集：批量数据采集、离线模板线上化

##✨我们除了提供本项目，相关的项目演示地址如下：
- 管理平台（含管理平台）：https://frame.bctools.cn/
- 低代码开发平台：https://app.bctools.cn/
- 数据智仓（数据分析平台）：http://bi.bctools.cn/
- 物联网平台：http://iot.bctools.cn/
- AI套件：https://ai.bctools.cn/
- 规则引擎：http://rules.bctools.cn/
- 逻辑引擎：http://logic.bctools.cn/
- APS（智能排产）：https://aps.bctools.cn/
- 视频会议：http://meeting.bctools.cn/
- 企业文档：http://knowledge.bctools.cn/
- 企业计划（项目管理）：http://teamwork.bctools.cn/
- md编辑器插件：http://md.bctools.cn/
- PPT编辑器插件：http://ppt.bctools.cn/
- Excel编辑器插件：http://excel.bctools.cn/
- 在线白板插件：http://draw.bctools.cn/
- 企业邮筒（Web邮箱客户端）：http://mailbox.bctools.cn/
- 智能调度：https://rss.bctools.cn
- SPC：https://spc.bctools.cn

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
技术交流与商务支持

<img width="200" height="343" alt="2026年12月15日" src="https://github.com/user-attachments/assets/02146285-636e-44f0-9359-b0dcd79bf1a3" />


联系商务

![输入图片说明](public/7.png)

官网：http://www.bctools.cn/

邮箱：13983607003@139.com

微信：ruanjbz
