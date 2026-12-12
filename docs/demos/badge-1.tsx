import React from 'react'
import { Avatar, Badge, Button } from '@wuyangfan/nova-ui'

export default function Example() {
  const [n, set] = React.useState(5)
  return (
    <div className="nv-stack">
      <Badge count={n} badgeLabel={n + ' 条消息'}>
        <Avatar name="山" className="nv-pine" />
      </Badge>
      <Badge status="success" dot badgeLabel="在线">
        <Avatar name="柚" />
      </Badge>
      <Badge count={102} badgeLabel="102 条通知">
        <Avatar name="N" className="nv-moss" />
      </Badge>
      <Button size="sm" variant="outline" onClick={() => set(n ? 0 : 5)}>
        {n ? '全部已读' : '重置消息'}
      </Button>
    </div>
  )
}
