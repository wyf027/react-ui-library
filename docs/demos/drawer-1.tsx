import React from 'react'
import { Drawer, Button, Divider } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [open, set] = React.useState(false)
  return (
    <>
      <Button onClick={() => set(true)}>行程详情　→</Button>
      <Drawer open={open} onClose={() => set(false)} title="行程详情">
        <div className="sun-stack">
          <div className="sun-tile">SHA　→　HND</div>
          <Divider variant="dashed">NV 074</Divider>
          <div>12 月 18 日　08:30 · 上海虹桥</div>
          <div>12 月 18 日　12:20 · 东京羽田</div>
          <Button block onClick={() => set(false)}>
            完成
          </Button>
        </div>
      </Drawer>
    </>
  )
}
