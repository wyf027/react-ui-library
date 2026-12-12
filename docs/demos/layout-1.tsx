import React from 'react'
import {
  Layout,
  LayoutHeader,
  LayoutSider,
  LayoutContent,
} from '@wuyangfan/nova-ui'

export default function Demo() {
  const [on, set] = React.useState(false),
    [page, jump] = React.useState(0)
  return (
    <Layout className="sun-shell">
      <LayoutHeader>
        <b>Nova Air</b>　/　工作台
      </LayoutHeader>
      <Layout direction="horizontal">
        <LayoutSider
          width={112}
          collapsedWidth={58}
          collapsible
          collapsed={on}
          onCollapse={set}
        >
          {['机票', '酒店', '路线'].map((x, i) => (
            <button key={x} aria-pressed={i === page} onClick={() => jump(i)}>
              {on ? i + 1 : x}
            </button>
          ))}
        </LayoutSider>
        <LayoutContent component="section">
          <div className="sun-tile">
            {['上海 → 东京', '浅草 · 两晚', '东京 → 箱根'][page]}
          </div>
        </LayoutContent>
      </Layout>
    </Layout>
  )
}
