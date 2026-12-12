import React from 'react'
import { TreeSelect } from '@wuyangfan/nova-ui'

export default function Demo() {
  return (
    <div className="nv-example">
      <TreeSelect
        defaultValue="lake"
        data={[
          {
            key: 'fuji',
            title: '富士山',
            children: [
              { key: 'lake', title: '河口湖' },
              { key: 'park', title: '大石公园' },
            ],
          },
          { key: 'tokyo', title: '东京', children: [{ key: 'asakusa', title: '浅草寺' }] },
        ]}
      />
    </div>
  )
}
