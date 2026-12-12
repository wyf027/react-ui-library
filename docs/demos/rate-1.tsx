import React from 'react'
import { Rate } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [v, set] = React.useState(4)
  return (
    <div className="nv-example">
      <b>这次旅程怎么样？</b>
      <Rate aria-label="旅程评分" value={v} onChange={set} />
      <output>{['请评分', '有待改善', '一般', '还可以', '很满意', '非常出色'][v]}</output>
    </div>
  )
}
