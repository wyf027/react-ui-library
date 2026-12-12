import React from 'react'
import { DatePicker } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [v, set] = React.useState('2026-12-18')
  return (
    <div className="nv-example">
      <label>
        出发日期
        <DatePicker value={v} onChange={set} />
      </label>
      <label>
        返程日期
        <DatePicker key={v} min={v} defaultValue={v} />
      </label>
    </div>
  )
}
