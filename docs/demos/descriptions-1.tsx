import React from 'react'
import { Descriptions, Tag } from '@wuyangfan/nova-ui'

export default function Example() {
  return (
    <Descriptions
      columns={2}
      items={[
        { key: 'a', label: '航班', children: 'NV 074' },
        { key: 'b', label: '状态', children: <Tag color="success">已确认</Tag> },
        { key: 'c', label: '出发', children: '上海虹桥 · 08:30' },
        { key: 'd', label: '到达', children: '东京羽田 · 12:25' },
      ]}
    />
  )
}
