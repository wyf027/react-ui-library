import React from 'react'
import { Mentions } from '@wuyangfan/nova-ui'

export default function Demo() {
  return (
    <div className="nv-example">
      <b>邀请旅伴</b>
      <Mentions
        placeholder="输入消息或点选下方旅伴"
        aria-label="邀请旅伴"
        options={[{ value: '小林' }, { value: '阿杰' }, { value: 'Luna' }]}
      />
    </div>
  )
}
