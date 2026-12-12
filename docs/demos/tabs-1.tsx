import React from 'react'
import { Tabs } from '@wuyangfan/nova-ui'

export default function Example() {
  return (
    <Tabs
      items={['出发', '抵达', '行李'].map((label, i) => ({
        key: String(i),
        label,
        content: (
          <div className="nv-tab-page">
            <b>{['上海虹桥 · T1', '东京羽田 · T3', '托运行李'][i]}</b>
            <span>{['08:30 起飞', '12:25 抵达', '每人 23 kg'][i]}</span>
          </div>
        ),
      }))}
    />
  )
}
