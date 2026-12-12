import React from 'react'
import { Notification, Button } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [open, set] = React.useState(true)
  return (
    <div className="sun-stack">
      <Notification
        type="info"
        title="值机开放"
        description="NV 074 现可在线选择座位。"
        open={open}
        onClose={() => set(false)}
      />
      <Button variant="outline" onClick={() => set(!open)}>
        {open ? '全部已读' : '查看通知'}
      </Button>
    </div>
  )
}
