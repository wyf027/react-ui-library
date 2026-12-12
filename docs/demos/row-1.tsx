import React from 'react'
import { Row, Col } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [n, setN] = React.useState(12)
  return (
    <div className="sun-stack">
      <label className="sun-control">
        列间距
        <input
          type="range"
          min="0"
          max="32"
          value={n}
          onChange={(e) => setN(+e.target.value)}
        />
        <output>{n}</output>
      </label>
      <Row gap={n}>
        {['上海', '东京', '大阪'].map((x) => (
          <Col key={x} span={4}>
            <div className="sun-tile">{x}</div>
          </Col>
        ))}
      </Row>
    </div>
  )
}
