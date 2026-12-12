# Input 输入框

用单行输入框收集文本。通过 `label` 为输入框提供关联标签，用 `helperText` 或 `error` 补充说明。

[在线预览](https://wyf027.github.io/react-ui-library/components/input/) · [API 参考](../../../../../../../docs/components/input.md#api)

## 实时统计字数

```tsx
import { useState } from 'react'
import { Input } from '@wuyangfan/nova-ui'
import '@wuyangfan/nova-ui/styles.css'

export default function TripName() {
  const [name, setName] = useState('')

  return (
    <Input
      label="行程名称"
      value={name}
      onValueChange={setName}
      maxLength={24}
      suffix={<small>{name.length}/24</small>}
    />
  )
}
```

## 使用建议

- `value` 配合 `onValueChange` 管理输入值。只需设置初始内容时使用 `defaultValue`。
- `prefix` 和 `suffix` 接受 React 节点，可放置清空按钮或切换密码可见性的按钮。用 `type="password"` 隐藏密码。
- `size` 遵循 `ComponentSize`，可选 `sm`、`md` 和 `lg`。
