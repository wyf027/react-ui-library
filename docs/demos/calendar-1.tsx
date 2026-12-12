import React from 'react'
import { Calendar } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [v, set] = React.useState('2026-12-18')
  return (
    <div className="nv-example">
      <Calendar value={v} onChange={set} />
      <output>出发日期　{v}</output>
    </div>
  )
}
