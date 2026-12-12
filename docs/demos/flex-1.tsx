import React from 'react'
import { Flex, Button } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [on, set] = React.useState(false)
  return (
    <div className="sun-stack">
      <Flex gap={8} vertical={on} align="center">
        {['上海', '东京', '大阪'].map((x) => (
          <span className="sun-chip" key={x}>
            {x}
          </span>
        ))}
      </Flex>
      <Button variant="outline" onClick={() => set(!on)}>
        切换为{on ? '横向' : '纵向'}排列
      </Button>
    </div>
  )
}
