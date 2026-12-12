import React from 'react'
import { List, Avatar, Button } from '@wuyangfan/nova-ui'

export default function Example() {
  const [ids, set] = React.useState<number[]>([0])
  return (
    <List
      bordered
      header="同行旅客"
      dataSource={['林秋', '唐遥', '陆晓'].map((name, i) => ({
        key: i,
        title: name,
        description: ['上海虹桥', '东京羽田', '大阪关西'][i],
        avatar: <Avatar name={name} className={['nv-moss', 'nv-pine', ''][i]} />,
        content: null,
        extra: (
          <Button
            size="sm"
            variant={ids.includes(i) ? 'ghost' : 'outline'}
            aria-pressed={ids.includes(i)}
            onClick={() => set(ids.includes(i) ? ids.filter((n) => n !== i) : [...ids, i])}
          >
            {ids.includes(i) ? '已关注' : '关注'}
          </Button>
        ),
      }))}
    />
  )
}
