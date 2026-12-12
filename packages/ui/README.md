<p align="center">
  <a href="https://wyf027.github.io/react-ui-library/">
    <img src="https://wyf027.github.io/react-ui-library/favicon.svg" width="80" height="80" alt="Nova UI" />
  </a>
</p>

<h1 align="center">Nova UI</h1>

<div align="center">

[![npm 版本](https://img.shields.io/npm/v/@wuyangfan/nova-ui.svg?color=cf3d19)](https://www.npmjs.com/package/@wuyangfan/nova-ui)
[![CI](https://github.com/wyf027/react-ui-library/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/wyf027/react-ui-library/actions/workflows/ci.yml)

React 组件库，提供 TypeScript 类型、明暗主题和预编译样式。支持 ESM 和 CommonJS。

[交互文档](https://wyf027.github.io/react-ui-library/components/overview/) · [使用示例](#使用示例) · [GitHub](https://github.com/wyf027/react-ui-library)

</div>

## 安装

在项目中使用 React 和 React DOM `^18.2.0`，然后安装 Nova UI。

```bash
npm install @wuyangfan/nova-ui
```

## 使用示例

在应用入口引入一次样式文件。`ThemeProvider` 提供主题，子组件通过 `useTheme()` 读取配色。点击按钮，预览区域的背景和文字会一起切换。

```tsx
import { useState } from 'react'
import { Button, ThemeProvider, useTheme } from '@wuyangfan/nova-ui'
import '@wuyangfan/nova-ui/styles.css'

function Itinerary() {
  const { theme } = useTheme()
  const { bg, text } = theme.tokens.color

  return (
    <section style={{ backgroundColor: bg, color: text, padding: 20 }}>
      上海虹桥 → 东京羽田
    </section>
  )
}

export default function App() {
  const [dark, setDark] = useState(false)

  return (
    <ThemeProvider mode={dark ? 'dark' : 'light'}>
      <Itinerary />
      <Button onClick={() => setDark(value => !value)}>
        {dark ? '切换到浅色' : '切换到深色'}
      </Button>
    </ThemeProvider>
  )
}
```

## 文档

从 [Button](https://wyf027.github.io/react-ui-library/components/button/) 开始，修改 `variant` 和 `size` 查看效果与代码。点击「编辑代码」可以直接修改 TSX 并预览。也可以直接浏览 [Form](https://wyf027.github.io/react-ui-library/components/form/)、[Table](https://wyf027.github.io/react-ui-library/components/table/) 和 [Modal](https://wyf027.github.io/react-ui-library/components/modal/)。

在线文档跟随仓库主分支更新。使用已发布版本时，请以安装包中的 TypeScript 类型为准。

## 参与开发

查看[开发步骤](https://github.com/wyf027/react-ui-library#参与开发)、[组件 API 约定](https://github.com/wyf027/react-ui-library/blob/main/packages/ui/API_CONVENTIONS.md)和[测试指南](https://github.com/wyf027/react-ui-library/blob/main/packages/ui/TESTING.md)。遇到问题可在 [GitHub Issues](https://github.com/wyf027/react-ui-library/issues) 提交复现示例。
