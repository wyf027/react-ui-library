import React from 'react'
import { Switch } from '@wuyangfan/nova-ui'

export default function Demo() {
  return (
    <div className="nv-example">
      <div className="nv-row">
        登机提醒
        <Switch aria-label="登机提醒" defaultChecked />
      </div>
      <div className="nv-row">
        同步到日历
        <Switch aria-label="同步到日历" />
      </div>
      <div className="nv-row">
        飞行模式
        <Switch aria-label="飞行模式" checkedChildren="开" unCheckedChildren="关" />
      </div>
    </div>
  )
}
