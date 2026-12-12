import React from 'react'
import { Loading, Button } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [open, set] = React.useState(true)
  return (
    <div className="sun-stack">
      {open ? (
        <Loading size="md" text="正在查找航班…" />
      ) : (
        <div className="sun-tile">上海 → 东京</div>
      )}
      <Button variant="outline" onClick={() => set(!open)}>
        {open ? '完成加载' : '重新加载'}
      </Button>
    </div>
  )
}
