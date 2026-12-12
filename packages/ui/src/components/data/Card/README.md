# Card 卡片

把同一主题的标题、内容和操作组合在一起。

[在线预览](https://wyf027.github.io/react-ui-library/components/card/) · [API 参考](../../../../../../docs/components/card.md#api)

## 航班摘要

```tsx
import { Button, Card } from '@wuyangfan/nova-ui'
import '@wuyangfan/nova-ui/styles.css'

export default function FlightCard() {
  return (
    <Card
      title="上海虹桥 → 东京羽田"
      extra="NV 074"
      actions={<Button href="https://wyf027.github.io/react-ui-library/">选择日期</Button>}
    >
      08:30 出发，12:20 到达。时间均为当地时间。
    </Card>
  )
}
```

## 使用建议

- 用 `cover` 放置封面，`title` 和 `extra` 分别显示标题和补充信息，`actions` 放置底部操作。
- 设置 `loading` 后，卡片使用 `Spin` 在内容上方显示加载状态。
