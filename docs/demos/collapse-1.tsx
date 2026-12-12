import React from 'react'
import { Collapse } from '@wuyangfan/nova-ui'

export default function Example() {
  return (
    <Collapse
      accordion
      defaultActiveKey={['a']}
      items={[
        {
          key: 'a',
          title: '在哪里办理值机？',
          content: '虹桥机场 1 号航站楼，前往 A 区自助柜台。',
        },
        {
          key: 'b',
          title: '可以带几件手提行李？',
          content: '每人可携带一件手提行李，详情请查看行程单。',
        },
        { key: 'c', title: '如何调整座位？', content: '在行程详情中选择「更换座位」。' },
      ]}
    />
  )
}
