import React from 'react'
import { TimePicker } from '@wuyangfan/nova-ui'

export default function Demo() {
  return (
    <div className="nv-example">
      <div className="nv-row">
        起飞
        <TimePicker aria-label="起飞" defaultValue="08:30" />
      </div>
      <div className="nv-row">
        降落
        <TimePicker aria-label="降落" defaultValue="12:45" />
      </div>
    </div>
  )
}
