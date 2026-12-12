import React from 'react'
import { Input } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [v, set] = React.useState('濑户内海的冬日')
  return (
    <div className="nv-example">
      <Input
        label="旅行手记"
        placeholder="给旅程取个名字"
        value={v}
        onValueChange={set}
        maxLength={24}
        suffix={<small>{v.length}/24</small>}
      />
      <Input label="航班号" prefix="NV" placeholder="074" helperText="输入三位航班编号" />
    </div>
  )
}
