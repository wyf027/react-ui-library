import React from 'react'
import { Watermark, Button } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [open, set] = React.useState(false)
  return (
    <div className="sun-stack">
      <Watermark content={open ? 'NOVA AIR' : 'DRAFT'}>
        <div style={{ padding: 24, minHeight: 136 }}>NV 074　/　行程单</div>
      </Watermark>
      <Button variant="outline" onClick={() => set(!open)}>
        切换水印
      </Button>
    </div>
  )
}
