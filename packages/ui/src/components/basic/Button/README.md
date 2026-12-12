# Button 按钮

用按钮触发操作。传入 `href` 时，组件会渲染为链接。

[在线预览](https://wyf027.github.io/react-ui-library/components/button/) · [API 参考](../../../../../../docs/components/button.md#api)

## 收藏行程

```tsx
import { useState } from 'react'
import { Button } from '@wuyangfan/nova-ui'
import '@wuyangfan/nova-ui/styles.css'

export default function SaveTrip() {
  const [saved, setSaved] = useState(false)

  return (
    <Button
      variant={saved ? 'solid' : 'outline'}
      aria-pressed={saved}
      onClick={() => setSaved(value => !value)}
    >
      收藏行程
    </Button>
  )
}
```

## 使用建议

- `variant` 可选 `solid`、`outline` 和 `ghost`，`color` 可选 `primary`、`neutral` 和 `danger`。
- 异步操作期间设置 `loading`，避免重复点击。
- 按钮默认使用 `type="button"`。需要提交表单时设置 `type="submit"`。自定义样式时保留 `nova-focus-ring` 键盘焦点提示。
