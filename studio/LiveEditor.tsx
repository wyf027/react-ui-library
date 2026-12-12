import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import Prism from 'prismjs'

// Never interpolate editor text into the document or evaluate it on the documentation origin.
function frameDocument() {
  const script = document.querySelector<HTMLScriptElement>('script[data-runner]')!.dataset.runner
  const css = document.querySelector<HTMLLinkElement>('link[rel=stylesheet]')!.href
  const nonce = crypto.getRandomValues(new Uint32Array(4)).join('')
  return `<!doctype html><html lang="zh-CN"><head>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${nonce}' 'unsafe-eval'; style-src 'unsafe-inline' ${css}; img-src data: blob:; base-uri 'none'; form-action 'none'">
    <link rel="stylesheet" href="${css}">
    <style>body,#host{background:transparent}#host{min-height:100vh;display:flex;align-items:center;justify-content:center}</style>
    </head><body class="studio dx-site"><div id="host"><div id="root"></div></div>
    <script nonce="${nonce}" src="${script}"></script></body></html>`
}

export default function LiveEditor({
  c,
  source,
  draft,
  copy,
  scene = false,
  grid = false,
  accent,
  still,
}) {
  const [text, write] = useState(() => (draft.current?.source === source ? draft.current.text : source))
  const [error, fail] = useState('')
  const [busy, pending] = useState(true)
  const [revision, run] = useState(0)
  const [composing, compose] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const current = useRef<HTMLIFrameElement | null>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const highlight = useRef<HTMLPreElement>(null)
  const html = useMemo(() => Prism.highlight(text + '\n', Prism.languages.tsx, 'tsx'), [text])

  function syncScroll() {
    const field = input.current!
    highlight.current!.scrollTo(field.scrollLeft, field.scrollTop)
  }
  useLayoutEffect(syncScroll, [text])
  useEffect(() => {
    draft.current = { source, text }
  }, [source, text, draft])

  useEffect(() => {
    if (composing) return
    const container = stage.current!
    let candidate: HTMLIFrameElement | null = null
    let timeout: number
    pending(true)
    fail('')
    function reject(message: string) {
      clearTimeout(timeout)
      candidate?.remove()
      candidate = null
      pending(false)
      fail(message)
    }
    function receive(e: MessageEvent) {
      const frame = candidate?.contentWindow === e.source ? candidate : current.current
      if (!frame || frame.contentWindow !== e.source || e.origin !== 'null') return
      const { type, height, message } = e.data || {}
      if (type === 'error') {
        if (frame === candidate) reject(String(message))
        else fail(String(message))
        return
      }
      if ((type === 'size' || type === 'ready') && Number.isFinite(height)) {
        frame.style.height = Math.max(245, Math.min(height, 620)) + 'px'
      }
      if (type === 'ready' && frame === candidate) {
        clearTimeout(timeout)
        current.current?.remove()
        current.current = frame
        candidate = null
        frame.inert = false
        frame.className = 'dx-live-frame'
        pending(false)
      }
    }
    window.addEventListener('message', receive)
    const timer = window.setTimeout(
      () => {
        const frame = document.createElement('iframe')
        candidate = frame
        frame.inert = true
        frame.title = c.name + ' 实时运行结果'
        frame.className = 'dx-live-frame dx-pending'
        frame.sandbox.add('allow-scripts')
        frame.referrerPolicy = 'no-referrer'
        frame.srcdoc = frameDocument()
        frame.addEventListener(
          'load',
          () => {
            if (candidate !== frame) return
            frame.contentWindow?.postMessage(
              {
                type: 'render',
                source: text,
                id: c.id,
                form: c.group === '表单',
                scene,
                accent,
                still,
                radius: getComputedStyle(container).getPropertyValue('--radius'),
              },
              '*',
            )
          },
          { once: true },
        )
        container.appendChild(frame)
        timeout = window.setTimeout(() => reject('加载超时，请检查网络后重试。'), 12000)
      },
      current.current ? 300 : 60,
    )
    return () => {
      clearTimeout(timer)
      clearTimeout(timeout)
      candidate?.remove()
      window.removeEventListener('message', receive)
    }
  }, [text, revision, composing, accent, still, scene, c.id, c.group])

  return (
    <div className="dx-live">
      <div className={'dx-stage' + (grid ? ' dx-dots' : '')} ref={stage} aria-busy={busy} />
      <div className="dx-editbar">
        <span role="status" data-error={!!error}>
          {error ? '请检查代码' : busy ? '正在更新…' : '实时运行'}
        </span>
        <button
          onClick={() => {
            pending(true)
            write(source)
            run((v) => v + 1)
            input.current?.scrollTo(0, 0)
          }}
        >
          恢复示例
        </button>
        <button onClick={() => copy(text)}>复制代码</button>
      </div>
      {error && (
        <div role="alert" className="dx-diagnostic">
          {error}
        </div>
      )}
      <div className="dx-editarea dx-code">
        <pre ref={highlight} aria-hidden="true">
          <code dangerouslySetInnerHTML={{ __html: html }} />
        </pre>
        <textarea
          aria-label={scene ? '编辑场景 TSX' : '编辑示例 TSX'}
          spellCheck={false}
          autoCorrect="off"
          autoCapitalize="off"
          autoComplete="off"
          wrap="off"
          ref={input}
          value={text}
          onChange={(e) => {
            pending(true)
            write(e.target.value)
          }}
          onScroll={syncScroll}
          onCompositionStart={() => compose(true)}
          onCompositionEnd={() => compose(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
              e.preventDefault()
              run((v) => v + 1)
            }
          }}
        />
      </div>
    </div>
  )
}
