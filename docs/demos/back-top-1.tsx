import React from 'react'
import { BackTop } from '@wuyangfan/nova-ui'

export default function Example() {
  const ref = React.useRef<HTMLDivElement>(null)
  return (
    <div style={{ position: 'relative' }}>
      <div ref={ref} className="nv-scroll" tabIndex={0}>
        <div>向下滚动，试试回到顶部 ↓</div>
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i}>行程记录　# {i + 1}</div>
        ))}
      </div>
      <BackTop
        className="!absolute"
        visibilityHeight={36}
        target={() => ref.current}
        aria-label="回到顶部"
      >
        ↑
      </BackTop>
    </div>
  )
}
