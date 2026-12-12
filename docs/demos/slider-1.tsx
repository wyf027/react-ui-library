import React from 'react'
import { Slider } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [v, set] = React.useState(18)
  return (
    <div className="nv-example">
      <div className="nv-row">
        行李重量<strong>{v} kg</strong>
      </div>
      <Slider aria-label="行李重量" value={v} onChange={set} showValue={false} max={32} />
      <div className="nv-row">
        <small>0 kg</small>
        <small>{v <= 23 ? '免费额度内' : '超出 ' + (v - 23) + ' kg'}</small>
        <small>32 kg</small>
      </div>
    </div>
  )
}
