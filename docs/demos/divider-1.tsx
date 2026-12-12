import React from 'react'
import { Divider, Button } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [on, set] = React.useState(false)
  return (
    <div className="sun-stack">
      <strong>上海虹桥　→　东京羽田</strong>
      <Divider variant={on ? 'solid' : 'dashed'}>NV 074</Divider>
      <Button size="sm" variant="ghost" onClick={() => set(!on)}>
        切换为{on ? '票根虚线' : '实线'}
      </Button>
    </div>
  )
}
