import React from 'react'
import { ColorPicker } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [color, set] = React.useState('#d63c14')
  return (
    <div className="nv-example">
      <div className="nv-row">
        票面色彩
        <ColorPicker aria-label="票面色彩" value={color} onChange={set} />
      </div>
      <div className="nv-swatches">
        {[0.12, 0.28, 0.52, 0.74, 1].map((k) => (
          <i key={k} style={{ backgroundColor: color, opacity: k }} />
        ))}
      </div>
    </div>
  )
}
