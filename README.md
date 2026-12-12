<p align="center">
  <a href="https://wyf027.github.io/react-ui-library/">
    <img src="./docs/public/favicon.svg" width="88" height="88" alt="Nova UI" />
  </a>
</p>

<h1 align="center">Nova UI</h1>

<div align="center">

[![npm 版本](https://img.shields.io/npm/v/@wuyangfan/nova-ui.svg?color=cf3d19)](https://www.npmjs.com/package/@wuyangfan/nova-ui)
[![组件测试与构建](https://github.com/wyf027/react-ui-library/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/wyf027/react-ui-library/actions/workflows/ci.yml)
[![文档部署](https://github.com/wyf027/react-ui-library/actions/workflows/docs-deploy.yml/badge.svg?branch=main)](https://github.com/wyf027/react-ui-library/actions/workflows/docs-deploy.yml)

为 React 18 和 TypeScript 构建的组件库。在线试用 74 个组件，调整参数，复制对应的 JSX。

[在线体验](https://wyf027.github.io/react-ui-library/) · [组件文档](https://wyf027.github.io/react-ui-library/components/overview/) · [快速开始](#快速开始) · [参与开发](#参与开发)

</div>

<p align="center">
  <a href="https://wyf027.github.io/react-ui-library/">
    <img width="590" src="./project-docs/assets/nova-itinerary.png" alt="日出旅票示例，日历、乘客人数和靠窗开关联动更新上海至东京的机票" />
  </a>
</p>

## 在线体验

打开[日出旅票](https://wyf027.github.io/react-ui-library/)，选一个出发日期，再增加一位乘客。左侧票根会随之更新。试试换个主题色，看看它如何同时影响日历、开关和按钮。

在[组件展厅](https://wyf027.github.io/react-ui-library/components/overview/)按 `⌘ K` 或 `Ctrl K` 搜索组件。在详情页调整参数，点击「编辑代码」就能直接修改完整 TSX。试着改掉按钮文案，预览会随输入更新。代码有误时会保留上一次成功的预览，点击「恢复示例」可以重来。

编辑器在浏览器内运行，支持导入 React、Nova UI 和组件库样式。切换组件前，请复制需要保留的修改。

## 快速开始

在使用 React 和 React DOM `^18.2.0` 的项目中安装组件库。

```bash
npm install @wuyangfan/nova-ui
```

在应用入口引入一次样式。下面的按钮可以在收藏和取消收藏之间切换。

```tsx
import { useState } from 'react'
import { Button } from '@wuyangfan/nova-ui'
import '@wuyangfan/nova-ui/styles.css'

export default function App() {
  const [saved, setSaved] = useState(false)

  return (
    <Button aria-pressed={saved} onClick={() => setSaved(value => !value)}>
      {saved ? '已收藏' : '收藏行程'}
    </Button>
  )
}
```

> 官网展示 `main` 分支的最新组件。npm 当前发布的 `1.0.0` 尚未包含日出旅票主题。要在本地体验新版，请按下方的[开发步骤](#参与开发)运行源码。

## 组件示例

| 场景 | 交互示例 |
| --- | --- |
| 预订行程 | [Calendar 选择日期](https://wyf027.github.io/react-ui-library/components/calendar/) · [Switch 切换座位偏好](https://wyf027.github.io/react-ui-library/components/switch/) · [Button 提交](https://wyf027.github.io/react-ui-library/components/button/) |
| 填写资料 | [Form 表单校验](https://wyf027.github.io/react-ui-library/components/form/) · [Input 字数统计](https://wyf027.github.io/react-ui-library/components/input/) |
| 查询航班 | [Table 筛选和排序](https://wyf027.github.io/react-ui-library/components/table/) · [Modal 确认行程](https://wyf027.github.io/react-ui-library/components/modal/) |

## 参与开发

使用 Node.js 22 和 npm，在仓库根目录运行以下命令。

```bash
git clone https://github.com/wyf027/react-ui-library.git
cd react-ui-library
npm ci
npm run build
npm run preview:docs
```

打开[本地站点](http://127.0.0.1:8137/react-ui-library/)预览生产版文档。编辑 [studio](./studio) 后用 `npm run build:studio` 重建交互页面。编辑 [dumi 指南和示例](./docs) 时可用 `npm run dev:docs` 启动开发服务器。

提交前请阅读 [API 约定](./packages/ui/API_CONVENTIONS.md)和[测试指南](./packages/ui/TESTING.md)，运行 `npm run lint:ui`、`npm run typecheck:ui` 和 `npm run test:ui`。

## 反馈与更新

在 [GitHub Issues](https://github.com/wyf027/react-ui-library/issues) 提交问题时，请附上组件名称、版本和最小复现示例。可在[提交记录](https://github.com/wyf027/react-ui-library/commits/main/)查看最新改动。

<details>
<summary>维护者发布说明</summary>

合入 `main` 后，[文档工作流](./.github/workflows/docs-deploy.yml)会将 `docs/dist` 部署到 GitHub Pages。仓库的 Pages 来源应设为 GitHub Actions。

[组件包工作流](./.github/workflows/publish.yml)会检查 [packages/ui/package.json](./packages/ui/package.json) 中的版本。已发布的版本会自动跳过。发布新版本需要在仓库 Secrets 中配置具有发布权限的 `NPM_TOKEN`。

</details>
