import React from 'react'
import { Spin, Button } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [open, set] = React.useState(true)
  return (
    <div className="sun-stack">
      <Spin spinning={open} delay={100}>
        <div className="sun-tile">上海 → 东京</div>
      </Spin>
      <Button variant="outline" onClick={() => set(!open)}>
        {open ? '完成加载' : '重新加载'}
      </Button>
    </div>
  )
}
