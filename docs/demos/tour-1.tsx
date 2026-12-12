import React from 'react'
import { Tour, Button } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [open, set] = React.useState(false)
  return (
    <>
      <Button onClick={() => set(true)}>开始导览　→</Button>
      {open && (
        <Tour
          defaultOpen
          onClose={() => set(false)}
          steps={[
            {
              key: 'a',
              title: '选择目的地',
              description: '在航班列表中查看目的地和起飞时间。',
            },
            {
              key: 'b',
              title: '确认座位',
              description: '选择靠窗或过道座位。',
            },
            {
              key: 'c',
              title: '领取登机牌',
              description: '打开票夹，随时查看行程。',
            },
          ]}
        />
      )}
    </>
  )
}
