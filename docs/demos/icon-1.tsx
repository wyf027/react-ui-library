import React from 'react'
import { Icon, Space } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [n, setN] = React.useState(28)
  return (
    <div className="sun-stack">
      <label className="sun-control">
        图标尺寸
        <input
          type="range"
          min="14"
          max="44"
          value={n}
          onChange={(e) => setN(+e.target.value)}
        />
        <output>{n}</output>
      </label>
      <Space size={18}>
        {[
          'M12 3v18M3 12h18M5.6 5.6l12.8 12.8M5.6 18.4 18.4 5.6',
          'M3 12l6 6 12-12',
          'M4 12h16m-7-7 7 7-7 7',
          'M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z',
        ].map((d, i) => (
          <Icon key={d} size={n} name={['sun', 'check', 'arrow', 'heart'][i]}>
            <svg
              viewBox="0 0 24 24"
              width={n}
              height={n}
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            >
              <path d={d} />
            </svg>
          </Icon>
        ))}
      </Space>
    </div>
  )
}
