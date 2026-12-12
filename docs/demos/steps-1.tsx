import React from 'react'
import { Steps, Button } from '@wuyangfan/nova-ui'

export default function Example() {
  const [n, set] = React.useState(1)
  return (
    <div className="nv-block">
      <Steps
        current={n}
        items={['选座', '值机', '登机'].map((title) => ({ title, key: title }))}
      />
      <Button size="sm" variant="outline" onClick={() => set((n + 1) % 3)}>
        {n === 2 ? '重新开始' : '下一步 →'}
      </Button>
    </div>
  )
}
