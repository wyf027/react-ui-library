import React from 'react'
import { Pagination } from '@wuyangfan/nova-ui'

export default function Example() {
  const [n, set] = React.useState(2)
  return (
    <div className="nv-block">
      <div aria-live="polite">
        行程记录 · 第 {(n - 1) * 10 + 1} – {n * 10} 条，共 50 条
      </div>
      <Pagination total={50} current={n} onChange={set} />
    </div>
  )
}
