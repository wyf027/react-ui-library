import React from 'react'
import { InputNumber } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [n, set] = React.useState(2)
  return (
    <div className="nv-example">
      <div className="nv-row">
        乘客人数
        <InputNumber
          aria-label="乘客人数"
          value={n}
          min={1}
          max={9}
          onChange={(v) => set(v ?? 1)}
        />
      </div>
      <div className="nv-row">
        往返合计<strong>¥ {(n * 1820).toLocaleString()}</strong>
      </div>
    </div>
  )
}
