import React from 'react'
import { SplitPane } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [n, setN] = React.useState(38)
  return (
    <div className="sun-stack">
      <label className="sun-control">
        左栏占比 %
        <input
          type="range"
          min="25"
          max="75"
          value={n}
          onChange={(e) => setN(+e.target.value)}
        />
        <output>{n}</output>
      </label>
      <SplitPane
        ratio={n + 'fr ' + (100 - n) + 'fr'}
        left={<div className="sun-tile">SHA</div>}
        right={<div className="sun-tile">HND</div>}
      />
    </div>
  )
}
