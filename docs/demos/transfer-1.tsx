import React from 'react'
import { Transfer } from '@wuyangfan/nova-ui'

export default function Demo() {
  return (
    <div className="nv-example">
      <Transfer
        defaultTargetKeys={['京都']}
        dataSource={['大阪', '神户', '京都', '奈良'].map((title) => ({ title, key: title }))}
      />
      <small>点击城市即可在两列间移动</small>
    </div>
  )
}
