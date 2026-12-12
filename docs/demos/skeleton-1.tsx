import React from 'react'
import { Skeleton, Button } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [open, set] = React.useState(true)
  return (
    <div className="sun-stack">
      {open ? (
        <Skeleton avatar active title paragraph={{ rows: 2 }} />
      ) : (
        <div className="sun-tile">上海 → 东京</div>
      )}
      <Button variant="outline" onClick={() => set(!open)}>
        {open ? '完成加载' : '重新加载'}
      </Button>
    </div>
  )
}
