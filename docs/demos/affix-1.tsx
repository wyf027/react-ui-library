import React from 'react'
import { Affix } from '@wuyangfan/nova-ui'

export default function Example() {
  return (
    <div className="nv-scroll" tabIndex={0}>
      <div>向下滚动，查看固定标题 ↓</div>
      <Affix offsetTop={0}>航班时刻 · 今日</Affix>
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i}>
          NV {100 + i}　东京　{10 + i}:30
        </div>
      ))}
    </div>
  )
}
