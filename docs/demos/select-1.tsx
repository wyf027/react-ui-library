import React from 'react'
import { Select } from '@wuyangfan/nova-ui'

export default function Demo() {
  return (
    <div className="nv-example">
      <Select
        label="舱位"
        defaultValue="economy"
        options={[
          { label: '经济舱', value: 'economy' },
          { label: '商务舱', value: 'business' },
          { label: '头等舱 · 已售罄', value: 'first', disabled: true },
        ]}
      />
      <Select
        label="座位偏好"
        placeholder="不限"
        options={[
          { label: '靠窗', value: 'window' },
          { label: '靠过道', value: 'aisle' },
        ]}
      />
    </div>
  )
}
