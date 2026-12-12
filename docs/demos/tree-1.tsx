import React from 'react'
import { Tree } from '@wuyangfan/nova-ui'

export default function Example() {
  return (
    <Tree
      aria-label="旅行相册"
      defaultExpandedKeys={['jp', 'tokyo']}
      data={[
        {
          key: 'jp',
          title: '日本',
          children: [
            {
              key: 'tokyo',
              title: '东京',
              children: [
                { key: 'a', title: '浅草寺' },
                { key: 'b', title: '新宿御苑' },
              ],
            },
            { key: 'kyoto', title: '京都', children: [{ key: 'c', title: '鸭川' }] },
          ],
        },
      ]}
    />
  )
}
