import React from 'react'
import { Cascader } from '@wuyangfan/nova-ui'

export default function Demo() {
  return (
    <div className="nv-example">
      <b>目的地</b>
      <Cascader
        defaultValue={['关东', '东京']}
        options={[
          {
            value: '关东',
            label: '关东',
            children: [
              { label: '东京', value: '东京' },
              { label: '横滨', value: '横滨' },
            ],
          },
          {
            value: '关西',
            label: '关西',
            children: [
              { label: '大阪', value: '大阪' },
              { label: '京都', value: '京都' },
            ],
          },
        ]}
      />
    </div>
  )
}
