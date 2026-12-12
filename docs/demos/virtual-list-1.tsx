import React from 'react'
import { VirtualList } from '@wuyangfan/nova-ui'

export default function Example() {
  return (
    <VirtualList
      className="nv-virtual"
      tabIndex={0}
      aria-label="一千条航班记录"
      items={Array.from({ length: 1000 }, (_, i) => i)}
      itemHeight={44}
      height={220}
      renderItem={(_, i) => (
        <div>
          <code>NV {String(i + 1).padStart(4, '0')}</code>
          <b>{['羽田', '福冈', '札幌', '大阪'][i % 4]}</b>
          <span>{String((i % 18) + 6).padStart(2, '0')}:25</span>
        </div>
      )}
    />
  )
}
