# Modal 对话框

需要用户暂时离开当前操作、查看或确认信息时使用对话框。

[在线预览](https://wyf027.github.io/react-ui-library/components/modal/) · [API 参考](../../../../../../../docs/components/modal.md#api)

## 查看行程

```tsx
import { useState } from 'react'
import { Button, Modal } from '@wuyangfan/nova-ui'
import '@wuyangfan/nova-ui/styles.css'

export default function TripDetails() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>查看行程</Button>
      <Modal open={open} title="行程详情" onClose={() => setOpen(false)}>
        <p>上海虹桥 → 东京羽田，航班 NV 074。</p>
        <Button onClick={() => setOpen(false)}>完成</Button>
      </Modal>
    </>
  )
}
```

## 交互与可访问性

- 通过 `open` 控制显示状态。按 `Escape`、点击对话框外部或关闭按钮时，组件会调用 `onClose`。
- 对话框通过 Portal 挂载，具有 `role="dialog"` 和 `aria-modal`。打开时焦点进入对话框，关闭后返回触发元素。

[对话框结构](./parts/ModalDialog.tsx) · [共享标题栏](../../../_internal/DialogHeader/)
