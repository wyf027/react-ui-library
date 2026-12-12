import React from 'react'
import { Radio } from '@wuyangfan/nova-ui'

export default function Demo() {
  const id = React.useId()
  return (
    <div className="nv-example">
      <b>餐食偏好</b>
      {['日式定食', '素食简餐', '无需餐食'].map((name, i) => (
        <Radio name={id} key={name} value={name} label={name} defaultChecked={i === 0} />
      ))}
    </div>
  )
}
