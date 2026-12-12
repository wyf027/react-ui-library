import React from 'react'
import { Tag, Button } from '@wuyangfan/nova-ui'

export default function Example() {
  const [k, set] = React.useState(0)
  return (
    <div className="nv-stack">
      <Tag color="success">已出发</Tag>
      <Tag color="warning">候补中</Tag>
      <Tag color="danger">已取消</Tag>
      <Tag key={k} closable closeAriaLabel="移除靠窗">
        靠窗
      </Tag>
      <Button size="sm" variant="ghost" onClick={() => set(k + 1)}>
        重置
      </Button>
    </div>
  )
}
