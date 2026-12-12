import React from 'react'
import { Alert, Button } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [n, show] = React.useState(0)
  return (
    <div className="sun-stack">
      <Alert
        type="success"
        message="预订成功"
        description="登机牌已存至票夹。"
        closable
        key={n}
      />
      <Alert
        type="warning"
        message="登机口已变更为 A12"
        closable
        key={n + 'warn'}
      />
      <Button variant="ghost" size="sm" onClick={() => show(n + 1)}>
        重新展示
      </Button>
    </div>
  )
}
