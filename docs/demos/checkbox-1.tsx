import React from 'react'
import { Checkbox } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [done, set] = React.useState(['护照'])
  return (
    <div className="nv-example">
      <b>行前清单 · {done.length}/3</b>
      {['护照', '旅行保险', '转换插头'].map((name) => (
        <Checkbox
          key={name}
          label={name}
          checked={done.includes(name)}
          onChange={(checked) => set(checked ? [...done, name] : done.filter((x) => x !== name))}
        />
      ))}
    </div>
  )
}
