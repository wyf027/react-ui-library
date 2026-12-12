import React from 'react'
import { Container } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [n, setN] = React.useState(20)
  return (
    <div className="sun-stack">
      <label className="sun-control">
        内边距
        <input
          type="range"
          min="0"
          max="48"
          value={n}
          onChange={(e) => setN(+e.target.value)}
        />
        <output>{n}</output>
      </label>
      <Container padding="none" className="sun-pad" style={{ padding: n }}>
        <div className="sun-tile">东京 · 城市漫游</div>
      </Container>
    </div>
  )
}
