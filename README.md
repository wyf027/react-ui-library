# @wuyangfan/nova-ui Monorepo

企业级 React 组件库工程，包含：

1. `packages/ui`：可发布的组件库包 `@wuyangfan/nova-ui`
2. `docs` 提供 dumi 指南、API 表格与可编辑示例。
3. `studio` 提供日出旅票首页、组件展厅和交互文档，直接使用工作区中的组件源码。

## 技术栈

- React 18 + TypeScript
- Tailwind CSS v3
- ESLint + Prettier
- tsup（ESM/CJS + d.ts）
- dumi 文档

## 本地开发

```bash
npm install
npm run dev:docs
```

## 构建

```bash
npm run build:ui
npm run build:docs
npm run build
```

### 预览生产版文档

在仓库根目录运行以下命令，再打开 [本地站点](http://127.0.0.1:8137/react-ui-library/)。

```bash
npm ci
npm run build:docs
npm run preview:docs
```

`npm run dev:docs` 启动 dumi 编辑环境。`npm run build:docs` 先输出 dumi 的指南与编辑器，再生成首页、组件概览和组件详情。仅修改展厅或参数配置时，可以运行 `npm run build:studio` 增量重建交互页面。侧栏清单来自 `docs/.dumirc.ts`，交互示例来自 `docs/demos`，参数模板和 API 补充信息位于 `studio/*-docs.cjs`。生成文件由构建流程管理。

## 发布 npm

当前仓库已配置 GitHub Actions 自动发布流程：

- 触发条件：push 到 `main`
- 流程：安装依赖 -> 构建 UI 包 -> 若版本未发布则自动 `npm publish`

你需要在 GitHub 仓库 Secrets 中配置：

- `NPM_TOKEN`：具有发布 `@wuyangfan/nova-ui` 权限的 npm token（建议 granular token，支持 bypass 2FA）

## 发布文档到 GitHub Pages

仓库已包含自动部署工作流 [`.github/workflows/docs-deploy.yml`](.github/workflows/docs-deploy.yml)。

1. push 到 `main` 后会自动构建并发布 `docs`。
2. 在 GitHub 仓库设置中打开 `Settings -> Pages -> Source: GitHub Actions`。
3. 发布地址为：`https://wyf027.github.io/react-ui-library/`。

## 包使用方式

```tsx
import '@wuyangfan/nova-ui/styles.css'
import { Button, ThemeProvider } from '@wuyangfan/nova-ui'

export function App() {
  return (
    <ThemeProvider mode="light">
      <Button>Hello Nova UI</Button>
    </ThemeProvider>
  )
}
```
