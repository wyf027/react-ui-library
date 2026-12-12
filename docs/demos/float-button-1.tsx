import React from 'react'
import { FloatButton } from '@wuyangfan/nova-ui'

export default function Example() {
  const [n, set] = React.useState(0)
  return (
    <div className="nv-float">
      <span aria-live="polite">已添加 {n} 份行程</span>
      <FloatButton
        tooltip="添加行程"
        position={{ bottom: 14, right: 14 }}
        className="!absolute"
        onClick={() => set(n + 1)}
      />
    </div>
  )
}
