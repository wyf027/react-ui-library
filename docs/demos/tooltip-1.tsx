import React from 'react'
import { Tooltip, Button } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [open, set] = React.useState(false)
  return (
    <div className="sun-stage">
      <Tooltip placement="top" content="支持免费改签">
        <Button variant="outline" onClick={() => set(!open)}>
          {open ? '✓ 已选灵活票' : '灵活票　ⓘ'}
        </Button>
      </Tooltip>
    </div>
  )
}
