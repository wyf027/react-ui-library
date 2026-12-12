import React from 'react'
import { Table, Tag } from '@wuyangfan/nova-ui'

export default function Example() {
  return (
    <Table
      title="航班动态"
      searchable
      emptyText="没有匹配的航班"
      rowKey="id"
      columns={[
        {
          key: 'id',
          title: '航班',
          sorter: (a, b) => String(a.id).localeCompare(String(b.id)),
        },
        { key: 'city', title: '目的地' },
        {
          key: 'status',
          title: '状态',
          filters: ['准点', '延误'].map((value) => ({ text: value, value })),
          render: (v) => <Tag color={v === '准点' ? 'success' : 'warning'}>{String(v)}</Tag>,
        },
      ]}
      dataSource={[
        { id: 'NV 074', city: '东京', status: '准点' },
        { id: 'NV 026', city: '大阪', status: '延误' },
        { id: 'NV 128', city: '札幌', status: '准点' },
      ]}
    />
  )
}
