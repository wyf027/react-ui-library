import React, { useEffect, useLayoutEffect, useState, useRef, useMemo } from 'react'
import LiveEditor from './LiveEditor'
import catalog from './.generated/catalog'
import { draw } from './landscape'
import Prism from 'prismjs'
import 'prismjs/components/prism-jsx'
import 'prismjs/components/prism-typescript'
import 'prismjs/components/prism-tsx'
import { Modal, Drawer, Toast, Button } from '@wuyangfan/nova-ui'
const cats = ['基础', '布局', '表单', '反馈', '数据展示', '导航']
const sorted = cats.flatMap((g) => catalog.filter((c) => c.group === g))
const icons = {
  基础: 'M12 3 2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5',
  布局: 'M3 4h18v16H3zM3 9h18M10 9v11',
  表单: 'M12 4H4v16h16v-8M9 15l1-4L19 2l3 3-9 9-4 1z',
  反馈: 'M5 16V9a7 7 0 1 1 14 0v7l2 2H3zM10 21h4',
  数据展示: 'M3 4h18v16H3zM3 10h18M3 15h18M10 4v16',
  导航: 'M3 10 21 3l-7 18-3-8z',
  down: 'M6 9l6 6 6-6',
  menu: 'M3 6h18M3 12h18M3 18h18',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  controls: 'M3 6h4m4 0h10M3 18h10m4 0h4M7 4h4v4H7zM13 16h4v4h-4z',
  play: 'M6 3l14 9-14 9z',
  check: 'M4 12l6 6L21 6',
  eye: 'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  link: 'M10 8l3-3a4.2 4.2 0 0 1 6 6l-3 3m-2 2-3 3a4.2 4.2 0 0 1-6-6l3-3m1 5 6-6',
  search: 'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16 16l6 6',
  copy: 'M9 9h11v12H9zM5 16H3V3h12v2',
  reset: 'M3 10a9 9 0 1 1 2 8M3 4v7h7',
  edit: 'M14 5l5 5M4 20l5-1 12-12-5-5L4 14z',
  code: 'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  close: 'M5 5l14 14M19 5 5 19',
  external: 'M5 19 19 5M7 5h12v12',
  max: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
}
function Svg({ n }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={icons[n]} />
    </svg>
  )
}
function Tool({ n, title, click, active }) {
  return (
    <button
      type="button"
      className="dx-icon"
      onClick={click}
      title={title}
      aria-label={title}
      aria-pressed={active}
    >
      <Svg n={n} />
    </button>
  )
}
function Code({ source, copy, small = false }) {
  const html = useMemo(() => Prism.highlight(source, Prism.languages.tsx, 'tsx'), [source])
  return (
    <div className={'dx-code' + (small ? ' dx-short' : '')}>
      <div>
        <span>
          <Svg n="code" />
          TSX
        </span>
        <button onClick={() => copy(source)}>
          <Svg n="copy" />
          复制代码
        </button>
      </div>
      <pre tabIndex={0}>
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </div>
  )
}
function Stamp({ accent, index }) {
  const canvas = useRef(null)
  useLayoutEffect(() => draw(canvas.current, accent), [accent])
  return (
    <div className="dx-stamp" aria-hidden>
      <div>
        <canvas ref={canvas} width="960" height="560" />
        <span>NOVA　/　{String(index + 1).padStart(3, '0')}</span>
      </div>
      <svg viewBox="0 0 100 40" fill="none" stroke="currentColor">
        {[4, 12, 20, 28].map((y) => (
          <path key={y} d={'M1 ' + y + 'q12 -8 24 0t24 0t24 0t24 0'} />
        ))}
      </svg>
    </div>
  )
}
const label = {
  size: '尺寸',
  color: '颜色',
  shape: '形状',
  variant: '样式',
  loading: '加载中',
  disabled: '禁用',
  block: '铺满宽度',
  children: '内容',
  label: '标签',
  defaultChecked: '默认选中',
  placeholder: '占位文字',
  allowClear: '允许清除',
  prefix: '前缀',
  helperText: '提示',
  dir: '方向',
  controls: '步进按钮',
  max: '上限',
  min: '下限',
  step: '步长',
  showValue: '显示数值',
  placement: '位置',
  title: '标题',
  status: '状态',
  duration: '时长',
  year: '年份',
  month: '起始月份',
  count: '数量',
  checkedChildren: '选中文案',
  unCheckedChildren: '未选文案',
  defaultValue: '默认值',
}
const overlays = {
  modal: { title: '确认行程' },
  drawer: { placement: ['right', 'left', 'bottom', 'top'], title: '行程详情' },
  toast: { status: ['success', 'info', 'warning', 'error'], duration: [2000, 3000, 5000] },
}
function Layer({ c, values }) {
  const [open, toggle] = useState(false)
  const Component = { modal: Modal, drawer: Drawer, toast: Toast }[c.id]
  return (
    <>
      <Button onClick={() => toggle(true)}>打开{c.label}</Button>
      <Component open={open} onClose={() => toggle(false)} {...values}>
        {c.id === 'toast' ? '已更新行程' : '上海虹桥 → 东京羽田　·　NV 074'}
      </Component>
    </>
  )
}
function makeSource(c, values, snippet = false) {
  const overlay = !!overlays[c.id]
  const names = overlay ? [c.name, 'Button'] : c.names
  const attrs = Object.entries(values)
    .map(([k, v]) => k + '={' + JSON.stringify(v) + '}')
    .join('\n  ')
  if (c.inline) return c.inline.replace('<' + c.name, '<' + c.name + ' ' + attrs)
  const template = overlay
    ? '<' +
      c.name +
      ' open={open} onClose={() => setOpen(false)}>' +
      (c.id === 'toast' ? '已更新行程' : '上海虹桥 → 东京羽田　·　NV 074') +
      '</' +
      c.name +
      '>'
    : c.template
  const jsx = template
    .replace(/<[A-Z]\w*\s*/, (m) => m.trimEnd() + (attrs ? '\n  ' + attrs + '\n  ' : ' '))
    .replace(/\n  \/>$/, '\n/>')
  if (snippet) return jsx
  const source = overlay
    ? 'export default function Example() {\n  const [open, setOpen] = React.useState(false)\n  return <>\n    <Button onClick={() => setOpen(true)}>打开' +
      c.label +
      '</Button>\n    ' +
      jsx.replace(/\n/g, '\n    ') +
      '\n  </>\n}'
    : 'export default function Example() {\n  return (\n    ' +
      jsx.replace(/\n/g, '\n    ') +
      '\n  )\n}'
  return (
    "import React from 'react'\nimport { " +
    names.join(', ') +
    " } from '@wuyangfan/nova-ui'\nimport '@wuyangfan/nova-ui/styles.css'\n\n" +
    source
  )
}
function Playground({ c, copy, accent, color, colors, notify, still }) {
  const [editing, edit] = useState(false)
  const draft = useRef(null)
  const schema = overlays[c.id] || c.controls
  const defaults = Object.fromEntries(
    Object.entries(schema).map(([key, item]) => [key, Array.isArray(item) ? item[0] : item]),
  )
  const [values, set] = useState(defaults),
    [serial, reset] = useState(0),
    [grid, toggle] = useState(true),
    [full, expand] = useState(false),
    [open, code] = useState(true)
  const fullRef = useRef(null)
  const live = Boolean(c.Live || overlays[c.id])
  const [complete, showFullCode] = useState(false)
  const source = live ? makeSource(c, values) : c.source
  const compact = !c.inline && !overlays[c.id]
  const snippet = compact ? makeSource(c, values, true) : source
  const shown = complete ? source : snippet
  const remount = [
    serial,
    ...Object.entries(values)
      .filter(([k]) => /^default|^month$|^year$/.test(k))
      .map((x) => x[1]),
  ].join('|')
  useEffect(() => {
    if (!full) return
    const fn = (e) => {
      if (e.key === 'Escape' && !document.querySelector('[aria-modal=true]')) expand(false)
    }
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', fn)
    fullRef.current.focus()
    return () => {
      document.removeEventListener('keydown', fn)
      document.body.style.overflow = old
    }
  }, [full])
  function panel(k, item) {
    const v = values[k],
      update = (x) => set((old) => ({ ...old, [k]: x }))
    const name =
      label[k] || c.sections[0].rows.find((r) => r[0] === k)?.[1]?.split(/[，。 （]/)[0] || ''
    return (
      <div key={k} className="dx-line">
        <label htmlFor={'ctrl-' + k} title={name}>
          {k}
        </label>
        {typeof item === 'boolean' ? (
          <button
            role="switch"
            aria-checked={v}
            id={'ctrl-' + k}
            className="dx-switch"
            onClick={() => update(!v)}
          >
            <i />
          </button>
        ) : Array.isArray(item) ? (
          <select
            id={'ctrl-' + k}
            value={String(v)}
            onChange={(e) => update(item[e.target.selectedIndex])}
          >
            {item.map((x) => (
              <option key={String(x)} value={String(x)}>
                {String(x)}
              </option>
            ))}
          </select>
        ) : (
          <input id={'ctrl-' + k} value={v} onChange={(e) => update(e.target.value)} />
        )}
      </div>
    )
  }
  return (
    <div className={'dx-play' + (full ? ' dx-full' : '')} ref={fullRef} tabIndex={-1}>
      <div className="dx-bar">
        <span>
          <i />
          {editing ? '在线编辑' : '实时预览'}
        </span>
        <div className="dx-tools">
          <button className="dx-edit-action" aria-pressed={editing} onClick={() => edit(!editing)}>
            <Svg n={editing ? 'controls' : 'edit'} />
            {editing ? '返回调参' : '编辑代码'}
          </button>
          <div className="dx-swatches">
            {colors.map((v, i) => (
              <button
                key={v}
                aria-label={['朱红', '松绿', '海蓝', '葡萄紫', '炭黑'][i]}
                style={{ '--sw': v }}
                aria-pressed={v === accent}
                onClick={() => color(v)}
              />
            ))}
          </div>
          <Tool n="grid" click={() => toggle(!grid)} title="点阵背景" active={grid} />
          {!editing && (
            <Tool
              n="reset"
              title="重置示例"
              click={() => {
                draft.current = null
                set(defaults)
                reset(serial + 1)
                notify('示例已重置')
              }}
            />
          )}
          <Tool
            n={full ? 'close' : 'max'}
            title={full ? '退出放大' : '放大预览'}
            click={() => expand(!full)}
          />
        </div>
      </div>
      {editing ? (
        <LiveEditor {...{ c, source, copy, grid, accent, still, draft }} />
      ) : (
        <>
          <div className="dx-lab">
            <div data-demo={c.id} className={'dx-viewport' + (grid ? ' dx-dots' : '')}>
              <div
                onClick={(e) => {
                  if (c.id === 'button' && e.target.closest('button')) notify('已保存示例行程')
                }}
                key={remount}
                className={'dx-render ' + (c.group === '表单' ? 'nv-example' : '')}
              >
                {overlays[c.id] ? (
                  <Layer {...{ c, values }} />
                ) : live ? (
                  <c.Live {...values} />
                ) : (
                  <c.Demo />
                )}
              </div>
            </div>
            {Object.keys(schema).length > 0 && (
              <aside className="dx-props">
                <strong>
                  <Svg n="controls" />
                  组件参数
                </strong>
                {Object.entries(schema).map(([k, v]) => panel(k, v))}
              </aside>
            )}
          </div>
          <div className="dx-bottom">
            <button onClick={() => code(!open)} aria-expanded={open}>
              <Svg n="code" />
              {open ? '收起代码' : '展开代码'} <Svg n="down" />
            </button>
            {compact && open && (
              <div className="dx-modes">
                <button aria-pressed={!complete} onClick={() => showFullCode(false)}>
                  用法
                </button>
                <button aria-pressed={complete} onClick={() => showFullCode(true)}>
                  完整示例
                </button>
              </div>
            )}
            <button onClick={() => copy(shown)}>
              <Svg n="copy" />
              复制代码
            </button>
          </div>
          {open && <Code key={String(complete)} source={shown} copy={copy} small />}
        </>
      )}
    </div>
  )
}

function Api({ c }) {
  const [filter, find] = useState('')
  const sections = c.sections
    .map((s) => ({
      ...s,
      rows: s.rows.filter((row) => row.join(' ').toLowerCase().includes(filter.trim().toLowerCase())),
    }))
    .filter((s) => s.rows.length)
  return (
    <section className="dx-section" id="api">
      <div className="dx-section-heading">
        <h2>API 参考</h2>
        <label className="dx-search">
          <Svg n="search" />
          <input
            type="search"
            aria-label="筛选属性"
            value={filter}
            onChange={(e) => find(e.target.value)}
            placeholder="筛选属性…"
          />
        </label>
      </div>
      {sections.map((s) => (
        <div key={s.title} className="dx-api">
          {c.sections.length > 1 && <h3>{s.title}</h3>}
          <div>
            <table>
              <thead>
                <tr>
                  {['属性', '说明', '类型', '默认值'].map((t) => (
                    <th key={t}>{t}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((v, j) => (
                      <td key={j}>{j === 1 ? v : <code>{v === '-' ? '—' : v}</code>}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      {!sections.length && (
        <button className="dx-clear" onClick={() => find('')}>
          未找到属性，清除筛选
        </button>
      )}
    </section>
  )
}
function Example({ c, copy, accent, still }) {
  const [editing, edit] = useState(false)
  const draft = useRef(null)
  const [code, show] = useState(false),
    [n, set] = useState(0)
  return (
    <section className="dx-section" id="example">
      <div className="dx-section-heading">
        <h2>场景示例</h2>
        <div className="dx-tools">
          <button className="dx-edit-action" aria-pressed={editing} onClick={() => edit(!editing)}>
            <Svg n={editing ? 'eye' : 'edit'} />
            {editing ? '返回示例' : '编辑场景'}
          </button>
          {!editing && (
            <>
              <Tool
                n="reset"
                click={() => {
                  draft.current = null
                  set(n + 1)
                }}
                title="重置场景"
              />
              <Tool n="code" title="场景代码" active={code} click={() => show(!code)} />
            </>
          )}
        </div>
      </div>
      <div className="dx-scene">
        {editing ? (
          <LiveEditor {...{ c, copy, accent, still, draft }} source={c.source} scene />
        ) : (
          <>
            <div data-demo={c.id} className="nv-demo">
              <div className="nv-inner" key={n}>
                <c.Demo />
              </div>
            </div>
            {code && <Code source={c.source} copy={copy} />}
          </>
        )}
      </div>
    </section>
  )
}
function Sidebar({ c, query, search, toggle, field, mobile }) {
  const [fold, hide] = useState({})
  const matches = sorted.filter((x) =>
    (x.name + x.label + x.group + x.id).toLowerCase().includes(query.trim().toLowerCase()),
  )
  useLayoutEffect(() => {
    hide((old) => ({ ...old, [c.group]: false }))
  }, [c.id])
  useLayoutEffect(() => {
    if (query) return
    const a = document.querySelector('.dx-side [aria-current=page]')
    if (!a) return
    const rail = a.closest('.dx-tree')
    function reveal() {
      if (
        rail.clientHeight &&
        (a.offsetTop < rail.scrollTop || a.offsetTop > rail.scrollTop + rail.clientHeight - 60)
      )
        rail.scrollTop = a.offsetTop - rail.clientHeight * 0.3
    }
    reveal()
    window.addEventListener('resize', reveal)
    return () => window.removeEventListener('resize', reveal)
  }, [c.id, query, fold, mobile])
  return (
    <>
      <label className="dx-search">
        <Svg n="search" />
        <input
          ref={field}
          type="search"
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder="搜索组件…"
          aria-label="搜索文档"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && matches[0]) {
              location.hash = 'docs/' + matches[0].id
              search('')
              toggle(false)
              field.current?.blur()
            }
          }}
        />
        <kbd>⌘ K</kbd>
      </label>
      <div className="dx-tree">
        {cats.map((g) => {
          const list = matches.filter((x) => x.group === g),
            visible = !!query || !fold[g]
          return list.length ? (
            <div key={g}>
              <button
                className="dx-group"
                aria-expanded={visible}
                onClick={() => {
                  if (query) search('')
                  hide({ ...fold, [g]: visible })
                }}
              >
                <Svg n={g} />
                {g}
                <small>{list.length}</small>
                <Svg n="down" />
              </button>
              {visible && (
                <div className="dx-items">
                  {list.map((x) => (
                    <a
                      href={'#docs/' + x.id}
                      key={x.id}
                      onClick={() => {
                        toggle(false)
                        search('')
                      }}
                      aria-current={x === c ? 'page' : undefined}
                    >
                      {x.name}
                      <span>{x.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          ) : null
        })}
        {!matches.length && (
          <button className="dx-clear" onClick={() => search('')}>
            没有结果，清除搜索
          </button>
        )}
      </div>
    </>
  )
}
export default function Docs({
  detail: c,
  show,
  copy,
  accent,
  color,
  colors,
  still,
  reduce,
  leave,
  Logo,
  notify,
}) {
  const [mobile, toggle] = useState(false),
    [query, search] = useState(''),
    field = useRef(null),
    [active, mark] = useState('play')
  const index = sorted.indexOf(c)
  const hasExample = !c.inline
  const outline = [
    ['play', '实时预览'],
    ...(hasExample ? [['example', '场景示例']] : []),
    ['api', 'API 参考'],
    ['usage', '使用建议'],
  ]
  const focus = () => {
    const select = () => {
      field.current?.focus()
      field.current?.select()
    }
    if (matchMedia('(max-width:900px)').matches && !mobile) {
      toggle(true)
      requestAnimationFrame(select)
    } else select()
  }
  useEffect(() => {
    function key(e) {
      if (document.querySelector('[aria-modal=true]')) return
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        focus()
      }
      if (e.key === 'Escape') {
        if (query) search('')
        else toggle(false)
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [query, mobile])
  useEffect(() => {
    if (!mobile) return
    let prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => (document.body.style.overflow = prev)
  }, [mobile])
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    mark('play')
    toggle(false)
    search('')
    const onScroll = () => {
      let top =
        outline
          .filter(([id]) => document.getElementById(id)?.getBoundingClientRect().top <= 120)
          .at(-1)?.[0] || 'play'
      if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) top = 'usage'
      mark(top)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [c.id])
  function jump(id) {
    document.getElementById(id)?.scrollIntoView({
      behavior: still || matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth',
    })
  }
  return (
    <div className="dx-site">
      <header className="dx-head">
        <div>
          <button
            className="dx-menu"
            aria-label="组件列表"
            aria-expanded={mobile}
            onClick={() => toggle(!mobile)}
          >
            <Svg n={mobile ? 'close' : 'menu'} />
          </button>
          <a className="nv-brand" href="#home">
            <Logo />
            Nova UI
          </a>
          <nav>
            <button onClick={leave}>组件展厅</button>
            <a aria-current="page" href={'#docs/' + c.id} onClick={() => window.scrollTo(0, 0)}>
              组件文档
            </a>
            <a target="_blank" rel="noreferrer" href="/react-ui-library/guide/getting-started">
              快速开始 <Svg n="external" />
            </a>
          </nav>
          <div className="nv-tools">
            <button className="dx-small-search" onClick={focus} aria-label="搜索组件">
              <Svg n="search" />
            </button>
            <button onClick={() => reduce(!still)} aria-pressed={!still}>
              <i />
              {still ? '减少动态' : '动效开启'}
            </button>
            <a href="https://github.com/wyf027/react-ui-library" target="_blank" rel="noreferrer">
              GitHub <Svg n="external" />
            </a>
          </div>
        </div>
      </header>
      <div className="dx-layout">
        {mobile && <button className="dx-scrim" aria-label="关闭列表" onClick={() => toggle(false)} />}
        <nav aria-label="组件导航" className={'dx-side' + (mobile ? ' dx-mobile' : '')}>
          <Sidebar {...{ c, field, query, search, toggle, mobile }} />
        </nav>
        <main className="dx-doc" key={c.id}>
          <div className="dx-lead">
            <div className="dx-crumb">
              <button onClick={leave}>
                <Svg n="grid" />
                组件展厅
              </button>
              <span>/</span>
              {c.group}
              <span>/</span>
              {c.name}
            </div>
            <h1>
              {c.name}
              <span>{c.label}</span>
            </h1>
            <p>{c.intro}</p>
            <Stamp accent={accent} index={index} />
          </div>
          <section className="dx-section" id="play">
            <Playground {...{ c, copy, accent, color, colors, notify, still }} />
          </section>
          {hasExample && <Example {...{ c, copy, accent, still }} />}
          <Api c={c} />
          <section className="dx-section dx-usage" id="usage">
            <h2>使用建议</h2>
            <p>{c.tips}</p>
            {c.help.length > 0 && (
              <>
                <h3>键盘与可访问性</h3>
                {c.help.map((h, i) => (
                  <p key={i}>{h}</p>
                ))}
              </>
            )}
          </section>
          <div className="dx-next">
            {[-1, 1].map((n) => {
              const to = sorted[index + n]
              return to ? (
                <a key={n} href={'#docs/' + to.id}>
                  <span>{n === 1 ? '下一个 →' : '← 上一个'}</span>
                  <b>
                    {to.name}　{to.label}
                  </b>
                </a>
              ) : (
                <button key={n} onClick={leave}>
                  返回组件展厅
                </button>
              )
            })}
          </div>
        </main>
        <aside className="dx-toc">
          <b>本页目录</b>
          {outline.map(([id, name]) => (
            <button
              key={id}
              onClick={() => jump(id)}
              aria-current={active === id ? 'location' : undefined}
            >
              {name}
            </button>
          ))}
          <div>
            <button
              onClick={() => copy(location.origin + '/react-ui-library/components/' + c.id + '/')}
            >
              <Svg n="link" />
              复制链接
            </button>
            <a target="_blank" rel="noreferrer" href={'/react-ui-library/editor/' + c.id + '/'}>
              <Svg n="external" />
              dumi 编辑器
            </a>
          </div>
        </aside>
      </div>
    </div>
  )
}
