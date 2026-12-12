const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const generated = 'studio/.generated'
fs.mkdirSync(generated, { recursive: true })
const read = (f) => fs.readFileSync(f, 'utf8')
const config = read('docs/.dumirc.ts').split('"/components": [')[1]
let group = '',
  manifest = [],
  imports = []
for (const [, title, id] of config.matchAll(
  /"title": "([^"]+)"(?:,\s*"link": "\/components\/([^"]+)")?/g,
)) {
  if (!id) {
    group = title
    continue
  }
  if (id === 'overview') continue
  const [name, ...label] = title.split(' '),
    index = manifest.length
  const file = 'docs/demos/' + id + '-1.tsx'
  imports.push('import D' + index + ' from "../../' + file + '"')
  manifest.push({ id, group, name, label: label.join(' '), source: read(file) })
}
console.log(manifest.length, [...new Set(manifest.map((x) => x.group))])
if (manifest.length !== 74) throw Error('Expected 74')
require('./docgen.cjs')(manifest)
fs.writeFileSync(
  generated + '/catalog.ts',
  'import live from "./live";\n' +
    imports.join('\n') +
    '\nexport default ' +
    JSON.stringify(manifest) +
    '.map((x,i)=>({...x,Live:live[i],Demo:[' +
    manifest.map((_, i) => 'D' + i).join(',') +
    '][i]}))',
)
const bundle = (entry) =>
  require('esbuild').buildSync({
    entryPoints: [entry],
    bundle: true,
    write: false,
    jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"production"' },

    alias: { '@wuyangfan/nova-ui': path.resolve('packages/ui/src/index.ts') },
    minify: true,
  }).outputFiles[0].text
const cfg = require('../packages/ui/tailwind.config.cjs')
cfg.content = [
  './packages/ui/src/**/*.{tsx,ts}',
  './docs/demos/**/*-1.tsx',
  './studio/studio.tsx',
  './studio/.generated/*.tsx',
  './studio/Docs.tsx',
]
const range = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
const scale = (arr) => Object.fromEntries(range.map((k, i) => [k, arr[i]]))
cfg.theme.extend.colors = {
  brand: scale([
    'var(--tint)',
    'var(--tint)',
    '#ffbdae',
    '#ed8864',
    '#e85836',
    'var(--accent)',
    'var(--deep)',
    'var(--deep)',
    '#90321d',
    '#59261c',
    '#31110c',
  ]),
  slate: scale([
    '#f9f7f1',
    '#f2efe8',
    '#e6e2d8',
    '#d3cfc4',
    '#928f85',
    '#737066',
    '#59564f',
    '#41413b',
    '#2e302a',
    '#20221e',
    '#171915',
  ]),
}
cfg.theme.extend.borderRadius = {
  md: 'calc(var(--radius) * .75)',
  lg: 'var(--radius)',
  xl: 'calc(var(--radius) + 5px)',
}
require('postcss')([require('tailwindcss')(cfg)])
  .process(read('packages/ui/src/styles/index.css'), { from: undefined })
  .then(({ css }) => {
    css +=
      '\n' +
      ['base.css', 'forms.css', 'essentials.css', 'data.css', 'finish.css', 'docs.css', 'editor.css']
        .map((file) => read('studio/' + file))
        .join('\n')
    const out = 'docs/dist'
    const base = '/react-ui-library/'
    function asset(ext, source) {
      const hash = crypto.createHash('sha256').update(source).digest('hex').slice(0, 12)
      const file = 'sunrise-' + hash + '.' + ext
      fs.writeFileSync(path.join(out, file), source)
      return base + file
    }
    const script = asset('js', bundle('studio/studio.tsx'))
    const runner = asset('js', bundle('studio/runner.tsx'))
    const style = asset(
      'css',
      require('esbuild').transformSync(css, { loader: 'css', minify: true }).code,
    )
    function page(route, title) {
      const dir = path.join(out, route)
      fs.mkdirSync(dir, { recursive: true })
      const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · Nova UI</title><link rel="icon" href="${base}favicon.svg"><link rel="stylesheet" href="${style}"></head><body class="studio"><div id="root"></div><script defer src="${script}" data-runner="${runner}"></script></body></html>`
      fs.writeFileSync(path.join(dir, 'index.html'), html)
      if (route) fs.writeFileSync(dir + '.html', html)
    }
    page('', '日出旅票')
    page('components/overview', '组件展厅')
    for (const component of manifest)
      page('components/' + component.id, component.name + ' ' + component.label)
  })
