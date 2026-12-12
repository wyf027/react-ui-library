import React from 'react'
import { Progress, Button } from '@wuyangfan/nova-ui'

export default function Example() {
  const [n, set] = React.useState(55)
  return (
    <div className="nv-block">
      <span>导出旅行相册</span>
      <Progress percent={n} status={n === 100 ? 'success' : 'normal'} />
      <Button
        size="sm"
        variant="outline"
        onClick={() => set(n === 100 ? 0 : Math.min(100, n + 15))}
      >
        {n === 100 ? '重新导出' : '推进 15%'}
      </Button>
    </div>
  )
}
