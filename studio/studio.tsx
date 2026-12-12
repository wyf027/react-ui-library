import React, { useState as state, useEffect as effect, useRef as ref } from 'react'
import { createRoot } from 'react-dom/client'
import { Calendar, InputNumber, Switch, Slider, Button, ThemeProvider } from '@wuyangfan/nova-ui'
import Docs from './Docs'
import catalog from './.generated/catalog'
import { draw } from './landscape'
const colors = ['#cf3d19', '#147865', '#3654bf', '#79479e', '#242621']
const groups = ['精选', ...new Set(catalog.map((c) => c.group)), '全部']
const picks = 'button tabs slider table select modal carousel switch steps'
  .split(' ')
  .map((id) => catalog.find((c) => c.id === id))
const paths = {
  arrow: 'M3 12h18m-7-7 7 7-7 7',
  search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  heart: 'M12 21L3 12C-3 4 7 0 12 6 17 0 27 4 21 12Z',
  plane: 'M2 9l4 2h3L6 2h3l6 9h6q4 2 0 3h-6l-6 8H6l3-8H6l-4 2H1l2-4-2-3Z',
  copy: 'M9 9h11v12H9zM5 16H3V3h12v2',
  reset: 'M3 10a9 9 0 1 1 2 8M3 4v7h7',
  code: 'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  close: 'M5 5l14 14M19 5 5 19',
  max: 'M5 19 19 5m-12 0h12v12',
}
function I({ n, size = 17 }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      fill={n === 'plane' ? 'currentColor' : 'none'}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={paths[n]} />
    </svg>
  )
}
function Logo() {
  return (
    <svg viewBox="-20 -20 40 40" width="34" height="34">
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          fill="var(--accent)"
          rx="1"
          x="-2.4"
          y="-20"
          width="4.8"
          height="14"
          transform={'rotate(' + i * 30 + ')'}
        />
      ))}
    </svg>
  )
}
function Flight({ accent, color, round, setRound, notify, go, copy }) {
  const canvas = ref(null),
    [date, set] = state('2026-12-18'),
    [count, num] = state(2),
    [win, toggle] = state(true),
    [fav, like] = state(false)
  effect(() => draw(canvas.current, accent), [accent])
  const text =
    date.slice(5).replace('-', ' 月 ') + ' 日　·　' + count + ' 人' + (win ? '　·　靠窗' : '')
  return (
    <section className="departure">
      <div className="nv-intro">
        <small className="nv-mono">REACT COMPONENT LIBRARY</small>
        <h1>
          Nova UI<span>.</span>
        </h1>
        <h2>让界面有自己的性格。</h2>
        <p>74 个 React 组件，自由搭配。选一个日期，换一种配色，看看它们如何一起工作。</p>
        <div className="nv-links">
          <button onClick={() => go('全部')}>
            浏览全部组件 <I n="arrow" />
          </button>
          <a href="#docs/button">组件文档</a>
        </div>
        <button className="nv-copy" onClick={() => copy('npm i @wuyangfan/nova-ui')}>
          <span>$</span> npm i @wuyangfan/nova-ui <I n="copy" />
        </button>
      </div>
      <div className="nv-board">
        <div className="nv-pair">
          <article className="nv-ticket nv-panel">
            <canvas ref={canvas} width="960" height="560" aria-label="日出时的富士山" />
            <div className="nv-stamp nv-mono">
              NOVA AIR　 /　 NV 074{' '}
              <button aria-label="收藏航班" aria-pressed={fav} onClick={() => like(!fav)}>
                <I n="heart" />
              </button>
            </div>
            <div className="nv-flight">
              <div>
                SHA<small>上海虹桥</small>
              </div>
              <div className="nv-air">
                <I n="plane" size={21} />
              </div>
              <div>
                HND<small>东京羽田</small>
              </div>
            </div>
            <div className="nv-stub">
              <b key={text} aria-live="polite">
                {text}
              </b>
              <i />
            </div>
          </article>
          <div className="nv-panel nv-settings">
            <div>
              主题色
              <div className="nv-options">
                {colors.map((v, i) => (
                  <button
                    key={v}
                    aria-label={['朱红', '松绿', '海蓝', '葡萄紫', '炭黑'][i]}
                    style={{ '--sw': v }}
                    aria-pressed={v === accent}
                    onClick={() => color(v)}
                  >
                    {v === accent ? '✓' : ''}
                  </button>
                ))}
              </div>
            </div>
            <div>
              圆角
              <Slider
                value={round}
                min={0}
                max={26}
                showValue={false}
                aria-label="全局圆角"
                onChange={setRound}
              />
              <output>{round}px</output>
            </div>
          </div>
        </div>
        <div className="nv-pair">
          <Calendar value={date} onChange={set} />
          <div className="nv-panel nv-settings nv-book nv-example">
            <div>
              乘客人数
              <InputNumber
                aria-label="乘客人数"
                min={1}
                max={9}
                value={count}
                onChange={(v) => num(v || 1)}
              />
            </div>
            <div>
              靠窗座位
              <Switch aria-label="靠窗座位" checked={win} onChange={toggle} />
            </div>
            <Button
              onClick={() => notify('已生成示例行程　' + text)}
              block
              iconPosition="end"
              icon={<I n="arrow" />}
            >
              生成行程
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
function Card({ c, show, expanded = false, copy }) {
  const [key, restart] = state(0),
    [code, toggle] = state(false)
  return (
    <article className={'nv-exhibit' + (expanded ? ' nv-focus' : '')} data-id={c.id}>
      <div className="nv-cap">
        <button disabled={expanded} onClick={() => show(c)}>
          <strong>{c.name}</strong>
          <span>{c.label}</span>
        </button>
        <div>
          {!code && (
            <button title="重置示例" aria-label="重置示例" onClick={() => restart(key + 1)}>
              <I n="reset" size={15} />
            </button>
          )}
          <button
            aria-pressed={code}
            title="示例代码"
            aria-label="示例代码"
            onClick={() => toggle(!code)}
          >
            <I n="code" />
          </button>
          {!expanded && (
            <button title="组件文档" aria-label="组件文档" onClick={() => show(c)}>
              <I n="max" />
            </button>
          )}
        </div>
      </div>
      {code ? (
        <div className="nv-code">
          <button onClick={() => copy(c.source)}>复制 TSX</button>
          <pre>{c.source}</pre>
        </div>
      ) : (
        <div className="nv-demo" key={key} data-demo={c.id}>
          <div className="nv-inner">
            <c.Demo />
          </div>
        </div>
      )}
    </article>
  )
}
function fromRoute() {
  const route = location.pathname.match(/\/components\/([a-z0-9-]+)/)?.[1]
  const id = location.hash.startsWith('#docs/') ? location.hash.slice(6) : route
  return catalog.find((c) => c.id === id) || null
}
function App() {
  const [accent, color] = state(colors[0]),
    [round, setRound] = state(18),
    [group, change] = state('精选'),
    [q, search] = state(''),
    [detail, setDetail] = state(fromRoute),
    [msg, setMsg] = state(''),
    [still, reduce] = state(matchMedia('(prefers-reduced-motion: reduce)').matches)
  const field = ref(null),
    gallery = ref(null),
    timer = ref(0)
  const list = q.trim()
    ? catalog.filter((c) =>
        (c.name + c.label + c.id + c.group).toLowerCase().includes(q.trim().toLowerCase()),
      )
    : group === '全部'
      ? catalog
      : group === '精选'
        ? picks
        : catalog.filter((c) => c.group === group)
  function show(c) {
    const dest = c ? '#docs/' + c.id : '#home'
    if (location.hash !== dest) location.hash = dest
    setDetail(c)
  }
  effect(() => {
    function update() {
      const hash = location.hash
      if (hash === '#gallery' || hash === '#home' || hash.startsWith('#docs/')) {
        const slug = hash === '#gallery' ? 'overview' : hash.slice(6)
        const target =
          hash === '#home' ? '/react-ui-library/' : '/react-ui-library/components/' + slug + '/'
        if (hash === '#home' || slug === 'overview' || catalog.some((x) => x.id === slug))
          history.replaceState(null, '', target)
      }
      setDetail(fromRoute())
      if (location.pathname.includes('/components/overview')) go('全部')
      if (!fromRoute() && !location.pathname.includes('/components/overview')) window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', update)
    window.addEventListener('popstate', update)
    update()
    return () => {
      window.removeEventListener('hashchange', update)
      window.removeEventListener('popstate', update)
    }
  }, [])
  effect(() => {
    document.title = detail
      ? detail.name + ' ' + detail.label + ' · Nova UI'
      : 'Nova UI · 日出旅票 ｜ 74 个 React 组件'
  }, [detail])
  function notify(m) {
    clearTimeout(timer.current)
    setMsg(m)
    timer.current = setTimeout(() => setMsg(''), 2000)
  }
  async function copy(s) {
    try {
      await navigator.clipboard.writeText(s)
      notify('已复制到剪贴板')
    } catch {
      let el = document.createElement('textarea')
      document.body.append(el)
      el.value = s
      el.select()
      let ok = document.execCommand('copy')
      el.remove()
      notify(ok ? '已复制' : '请选择文字复制')
    }
  }
  function go(g, find = false) {
    change(g)
    search('')
    requestAnimationFrame(() => {
      gallery.current?.scrollIntoView({ block: 'start', behavior: still ? 'instant' : 'smooth' })
      if (find) field.current?.focus({ preventScroll: true })
    })
  }
  effect(() => {
    let root = document.documentElement
    root.style.setProperty('--accent', accent)
    root.style.setProperty('--radius', round + 'px')
    root.classList.toggle('still', still)
  }, [accent, round, still])
  effect(() => {
    function keys(e) {
      if (detail) return
      if (document.querySelector('[aria-modal=true]')) return
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        show(null)
        go('全部', true)
      }
      if (e.key === 'Escape' && document.activeElement === field.current) {
        search('')
        field.current.blur()
      }
    }
    window.addEventListener('keydown', keys)
    return () => window.removeEventListener('keydown', keys)
  }, [still, detail])
  const leave = () => {
    location.hash = '#gallery'
    setDetail(null)
    go('全部')
  }
  if (detail)
    return (
      <ThemeProvider>
        <Docs
          {...{ detail, show, copy, accent, color, colors, still, reduce, leave, Logo, I, notify }}
        />
        {msg && (
          <div role="status" className="nv-note">
            {msg}
          </div>
        )}
      </ThemeProvider>
    )
  return (
    <ThemeProvider>
      <div className="nv-wrap">
        <header className="nv-header">
          <button
            className="nv-brand"
            onClick={() => {
              show(null)
              window.scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' })
            }}
          >
            <Logo />
            Nova UI
          </button>
          <nav>
            <button
              onClick={() => {
                show(null)
                go('全部')
              }}
            >
              组件展厅
            </button>
            <button onClick={() => show(catalog.find((c) => c.id === 'button'))}>组件文档</button>
            <a href="/react-ui-library/guide/introduction" target="_blank" rel="noreferrer">
              指南 ↗
            </a>
            <a href="https://github.com/wyf027/react-ui-library" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </nav>
          <div className="nv-tools">
            <button
              aria-label="搜索组件"
              onClick={() => {
                show(null)
                go('全部', true)
              }}
            >
              <I n="search" />
              <kbd>⌘ K</kbd>
            </button>
            <button onClick={() => reduce(!still)} aria-pressed={!still}>
              <i />
              {still ? '减少动态' : '动效开启'}
            </button>
          </div>
        </header>
        <div hidden={!!detail}>
          <Flight {...{ accent, color, round, setRound, notify, go, copy }} />
        </div>
        <>
          <section className="nv-gallery" ref={gallery}>
            <div className="nv-title">
              <h2>
                组件展厅 <sup>{list.length}</sup>
              </h2>
              <label>
                <I n="search" />
                <input
                  type="search"
                  ref={field}
                  placeholder="搜索组件名称…"
                  value={q}
                  onChange={(e) => search(e.target.value)}
                />
                <kbd>⌘ K</kbd>
              </label>
            </div>
            <div className="nv-filter">
              {groups.map((g) => (
                <button
                  key={g}
                  aria-pressed={!q && g === group}
                  onClick={(e) => {
                    go(g)
                    e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' })
                  }}
                >
                  {g}
                </button>
              ))}
            </div>
            <div className="nv-grid" key={group + q}>
              {list.map((c) => (
                <Card key={c.id} {...{ c, show, copy }} />
              ))}
            </div>
            {!list.length && (
              <button className="nv-none" onClick={() => search('')}>
                没有匹配的组件，清除搜索 ↗
              </button>
            )}
          </section>
        </>
        <footer className="nv-footer">
          <span>Nova UI　 /　日出旅票</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' })}>
            回到顶部 ↑
          </button>
        </footer>
      </div>
      {msg && (
        <div role="status" className="nv-note">
          {msg}
        </div>
      )}
    </ThemeProvider>
  )
}
const setTrack = (el) => {
  if (el.type === 'range')
    el.style.setProperty(
      '--fill',
      ((Number(el.value) - Number(el.min)) / (Number(el.max || 100) - Number(el.min))) * 100 + '%',
    )
}
const tracks = () => document.querySelectorAll('input[type=range]').forEach(setTrack)
new MutationObserver(tracks).observe(document.getElementById('root'), {
  childList: true,
  subtree: true,
  attributes: true,
  attributeFilter: ['value', 'max', 'min'],
})
document.addEventListener('input', (e) => setTrack(e.target))
createRoot(document.getElementById('root')).render(<App />)
