import React from 'react'
import { Popconfirm, Button } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [open, set] = React.useState(false)
  return (
    <div className="sun-stage">
      {open ? (
        <Button variant="outline" onClick={() => set(false)}>
          已移除 · 撤销
        </Button>
      ) : (
        <Popconfirm
          title="移除这段行程？"
          description="仅从示例列表中移除"
          onConfirm={() => set(true)}
        >
          <Button color="danger" variant="outline">
            移除行程
          </Button>
        </Popconfirm>
      )}
    </div>
  )
}
