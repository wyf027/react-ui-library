import React from 'react'
import { Timeline, Button } from '@wuyangfan/nova-ui'

export default function Example() {
  const [reverse, set] = React.useState(false)
  return (
    <div className="nv-stack">
      <Timeline
        reverse={reverse}
        items={[
          { key: '1', title: '虹桥 · 办理值机', timestamp: '06:50', color: 'success' },
          { key: '2', title: '登机口 A12', timestamp: '08:00', color: 'success' },
          { key: '3', title: '羽田 · 抵达', timestamp: '12:25' },
        ]}
      />
      <Button size="sm" variant="ghost" onClick={() => set(!reverse)}>
        {reverse ? '正序' : '倒序'} ↕
      </Button>
    </div>
  )
}
