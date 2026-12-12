// Loaded only inside an opaque-origin, allow-scripts sandbox. Each revision gets a fresh document.
import React from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import { transform } from 'sucrase'
import * as Nova from '@wuyangfan/nova-ui'

const dependencies = new Map<string, unknown>([
  ['react', React],
  ['@wuyangfan/nova-ui', Nova],
  ['@wuyangfan/nova-ui/styles.css', {}],
])
function load(name: string) {
  if (!dependencies.has(name)) throw Error('预览只支持 React 和 Nova UI，无法导入 ' + name)
  return dependencies.get(name)
}

let failed = false
function report(error: unknown) {
  if (failed) return
  failed = true
  parent.postMessage({ type: 'error', message: String(error).slice(0, 500) }, '*')
}
window.addEventListener('error', (e) => report(e.error || e.message))
window.addEventListener('unhandledrejection', (e) => report(e.reason))

window.addEventListener('message', function run(event) {
  if (event.source !== parent || event.data?.type !== 'render') return
  window.removeEventListener('message', run)
  const { source, id, form, scene, accent, radius, still } = event.data
  try {
    const html = document.documentElement
    html.style.setProperty('--accent', accent)
    html.style.setProperty('--radius', radius)
    html.classList.toggle('still', still)
    const host = document.getElementById('host')!
    host.dataset.demo = id
    host.className = scene ? 'nv-demo' : 'dx-viewport'
    const target = document.getElementById('root')!
    target.className = scene ? 'nv-inner' : 'dx-render' + (form ? ' nv-example' : '')
    const { code } = transform(source, {
      transforms: ['typescript', 'jsx', 'imports'],
      production: true,
    })
    const exports: { default?: React.ElementType } = {}
    new Function('require', 'exports', 'React', code)(load, exports, React)
    const Example = exports.default
    if (!Example) throw Error('请用 export default 导出示例组件')
    const root = createRoot(target)
    flushSync(() => root.render(<Example />))
    // Wait until React has reported synchronous render errors before promoting this preview.
    setTimeout(() => {
      if (failed) return
      const measure = () => parent.postMessage({ type: 'size', height: host.offsetHeight }, '*')
      parent.postMessage({ type: 'ready', height: host.offsetHeight }, '*')
      new ResizeObserver(measure).observe(host)
    })
  } catch (error) {
    report(error)
  }
})
