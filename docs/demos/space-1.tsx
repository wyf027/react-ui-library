import React from 'react'
import { Space } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [n, setN] = React.useState(14)
  return (
    <div className="sun-stack">
      <label className="sun-control">
        元素间距
        <input
          type="range"
          min="0"
          max="40"
          value={n}
          onChange={(e) => setN(+e.target.value)}
        />
        <output>{n}</output>
      </label>
      <Space size={n}>
        {['东京', '京都', '奈良'].map((x) => (
          <span key={x} className="sun-chip">
            {x}
          </span>
        ))}
      </Space>
    </div>
  )
}
