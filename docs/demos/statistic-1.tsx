import React from 'react'
import { Statistic, Button } from '@wuyangfan/nova-ui'

export default function Example() {
  const [jpy, set] = React.useState(false)
  return (
    <div className="nv-stack">
      <Statistic
        title="行程预算"
        value={jpy ? '72,000' : '3,600'}
        prefix="¥"
        suffix={jpy ? 'JPY' : 'CNY'}
      />
      <Button variant="ghost" size="sm" onClick={() => set(!jpy)}>
        切换币种 ⇄
      </Button>
    </div>
  )
}
