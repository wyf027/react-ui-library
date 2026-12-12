import React from 'react'
import { Result, Button } from '@wuyangfan/nova-ui'

export default function Example() {
  const [ok, set] = React.useState(true)
  return (
    <Result
      status={ok ? 'success' : 'info'}
      title={ok ? '值机成功' : '已取消值机'}
      subTitle={ok ? '座位 16A · 登机口 A12' : '请选择座位后重新办理'}
      extra={
        <Button variant="outline" size="sm" onClick={() => set(!ok)}>
          {ok ? '取消值机' : '重新值机'}
        </Button>
      }
    />
  )
}
