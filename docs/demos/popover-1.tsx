import React from 'react'
import { Popover } from '@wuyangfan/nova-ui'

export default function Demo() {
  return (
    <div className="sun-stage">
      <Popover
        trigger={<span className="sun-chip">行李额度　＋</span>}
        content={
          <div>
            <b>经济舱</b>
            <p>随身携带 7 kg</p>
            <p>免费托运 20 kg</p>
          </div>
        }
      />
    </div>
  )
}
