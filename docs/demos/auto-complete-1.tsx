import React from 'react'
import { AutoComplete } from '@wuyangfan/nova-ui'

export default function Demo() {
  return (
    <div className="nv-example">
      <b>目的地</b>
      <AutoComplete
        aria-label="目的地"
        placeholder="输入城市或机场代码"
        options={['东京羽田 · HND', '东京成田 · NRT', '大阪关西 · KIX', '上海虹桥 · SHA'].map(
          (value) => ({ value }),
        )}
        allowClear
      />
    </div>
  )
}
