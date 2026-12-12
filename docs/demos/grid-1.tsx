import React from 'react'
import { Grid } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [n, setN] = React.useState(3)
  return (
    <div className="sun-stack">
      <label className="sun-control">
        每行列数
        <input
          type="range"
          min="2"
          max="4"
          value={n}
          onChange={(e) => setN(+e.target.value)}
        />
        <output>{n}</output>
      </label>
      <Grid cols={n} gap={8}>
        {['SHA', 'HND', 'KIX', 'PVG', 'NRT', 'CTS'].map((x) => (
          <div key={x} className="sun-tile">
            {x}
          </div>
        ))}
      </Grid>
    </div>
  )
}
