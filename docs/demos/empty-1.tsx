import React from 'react'
import { Empty, Button, Tag } from '@wuyangfan/nova-ui'

export default function Example() {
  const [empty, set] = React.useState(true)
  return empty ? (
    <Empty
      description="暂无符合条件的航班"
      image={
        <svg width="68" height="46" viewBox="0 0 68 46" aria-hidden="true">
          <circle cx="44" cy="16" r="13" fill="var(--accent)" />
          <path d="M1 40 24 10 39 29 49 20 67 40Z" fill="var(--ink)" />
          <path d="M15 22 24 10 33 22 24 19Z" fill="var(--paper)" />
        </svg>
      }
    >
      <Button size="sm" variant="outline" onClick={() => set(false)}>
        清除筛选
      </Button>
    </Empty>
  ) : (
    <div className="nv-stack">
      NV 074 · 东京<Tag color="success">准点</Tag>
      <Button size="sm" variant="ghost" onClick={() => set(true)}>
        恢复筛选
      </Button>
    </div>
  )
}
