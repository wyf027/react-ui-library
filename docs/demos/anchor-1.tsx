import React from 'react'
import { Anchor } from '@wuyangfan/nova-ui'

export default function Example() {
  const [active, set] = React.useState(0)
  const list = React.useRef<HTMLDivElement>(null)
  const titles = ['机场', '市区', '湖畔']
  return (
    <div className="nv-stack">
      <Anchor
        onClick={(e) => {
          const a = (e.target as Element).closest('a')
          if (!a) return
          e.preventDefault()
          const i = Number(a.hash.slice(-1))
          list.current?.scrollTo({ top: i * 130 })
          set(i)
        }}
        items={titles.map((title, i) => ({
          key: title,
          href: '#route' + i,
          title: (active === i ? '● ' : '') + title,
        }))}
      />
      <div
        className="nv-route"
        ref={list}
        onScroll={(e) => set(Math.round(e.currentTarget.scrollTop / 130))}
      >
        {titles.map((t, i) => (
          <div key={t} id={'route' + i}>
            <b>
              0{i + 1} · {t}
            </b>
            <br />
            {['东京羽田', '新宿车站', '河口湖畔'][i]}
          </div>
        ))}
      </div>
    </div>
  )
}
