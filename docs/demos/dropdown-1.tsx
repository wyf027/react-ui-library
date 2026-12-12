import React from 'react'
import { Dropdown } from '@wuyangfan/nova-ui'

export default function Example() {
  const [city, set] = React.useState('东京羽田')
  return (
    <Dropdown
      trigger={<span>{city}　⌄</span>}
      onChange={set}
      options={['东京羽田', '大阪关西', '札幌新千岁'].map((key) => ({
        key,
        label: key + (key === city ? ' ✓' : ''),
      }))}
    />
  )
}
