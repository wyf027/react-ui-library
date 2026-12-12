import React from 'react'
import { Menu } from '@wuyangfan/nova-ui'

export default function Example() {
  return (
    <Menu
      mode="horizontal"
      items={['探索', '行程', '收藏', '设置'].map((key) => ({ label: key, key }))}
    />
  )
}
