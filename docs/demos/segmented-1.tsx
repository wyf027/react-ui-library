import React from 'react'
import { Segmented } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [v, set] = React.useState('往返')
  return (
    <div className="nv-example">
      <Segmented
        value={v}
        onChange={set}
        options={['单程', '往返', '多程'].map((value) => ({ value, label: value }))}
      />
      <output>
        {v === '单程' ? '上海 → 东京' : v === '往返' ? '上海 ⇄ 东京' : '上海 → 东京 → 大阪'}
      </output>
    </div>
  )
}
