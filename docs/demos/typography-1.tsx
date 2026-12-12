import React from 'react'
import { Title, Text, Paragraph } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [n, setN] = React.useState(2)
  return (
    <div className="sun-stack">
      <label className="sun-control">
        标题层级
        <input
          type="range"
          min="1"
          max="5"
          value={n}
          onChange={(e) => setN(+e.target.value)}
        />
        <output>{n}</output>
      </label>
      <div className="sun-type">
        <Text>JAPAN　/　VOL. 01</Text>
        <Title level={n as 1 | 2 | 3 | 4 | 5}>富士山的第一缕光</Title>
        <Paragraph>
          清晨六点，湖面还没有风。远处的雪顶先亮了起来，接着是岸边一排小小的屋顶。
        </Paragraph>
      </div>
    </div>
  )
}
