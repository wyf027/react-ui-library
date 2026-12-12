import React from 'react'
import { Breadcrumb, Button } from '@wuyangfan/nova-ui'

export default function Example() {
  const [n, set] = React.useState(3)
  return (
    <div className="nv-stack">
      <Breadcrumb
        items={['亚洲', '日本', '东京']
          .slice(0, n)
          .map((label, i) => ({
            key: label,
            label,
            onClick: i + 1 < n ? () => set(i + 1) : undefined,
          }))}
      />
      {n < 3 && (
        <Button size="sm" variant="ghost" onClick={() => set(3)}>
          返回东京
        </Button>
      )}
    </div>
  )
}
