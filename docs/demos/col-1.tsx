import React from 'react'
import { Row, Col } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [n, setN] = React.useState(5)
  return (
    <div className="sun-stack">
      <label className="sun-control">
        左栏跨度
        <input
          type="range"
          min="2"
          max="10"
          value={n}
          onChange={(e) => setN(+e.target.value)}
        />
        <output>{n}</output>
      </label>
      <Row gap={8}>
        {[n, 12 - n].map((x, i) => (
          <Col key={i} span={x} className="sun-tile">
            {x}
          </Col>
        ))}
      </Row>
    </div>
  )
}
