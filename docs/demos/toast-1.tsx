import React from 'react'
import { Toast, Button, Space } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [n, show] = React.useState(0)
  return (
    <Space>
      <Button onClick={() => show(1)}>保存草稿</Button>
      <Button color="neutral" onClick={() => show(2)}>
        模拟失败
      </Button>
      <Toast
        key={n}
        open={!!n}
        status={n === 1 ? 'success' : 'error'}
        duration={2200}
        onClose={() => show(0)}
      >
        {n === 1 ? '✓　已保存到我的行程' : '×　网络异常，请稍后重试'}
      </Toast>
    </Space>
  )
}
