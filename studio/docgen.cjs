const fs = require('fs')
const clean = (s) =>
  s
    .trim()
    .replace(/\\\|/g, '|')
    .replace(/[\x60]|[*]{2}|<\/?kbd>/g, '')
    .replace(/\[(.*?)\]\([^)]+\)/g, '$1')
const cells = (l) =>
  l
    .trim()
    .slice(1, -1)
    .split(/(?<!\\)\|/)
    .map(clean)
module.exports = (manifest) => {
  const pages = Object.assign(
    {},
    ...['basic', 'data', 'form'].map((group) => require('./' + group + '-docs.cjs')),
  )
  const imports = new Set(),
    renderers = [],
    embedded = []
  const extra = {
    'float-button': { shape: ['circle', 'square'], tooltip: '添加行程', disabled: false },
    'back-top': { visibilityHeight: [36, 70, 120, 200] },
    affix: { offsetTop: [0, 8, 16, 32] },
    tree: { dir: ['ltr', 'rtl'] },
    anchor: { dir: ['ltr', 'rtl'] },
    tour: { defaultCurrent: [0, 1, 2] },
    notification: { type: ['info', 'warning', 'success', 'error'], duration: [0, 2000, 4000] },
    popconfirm: { okText: '移除', cancelText: '取消', defaultOpen: false },
  }
  let total = 0,
    live = 0
  for (const c of manifest) {
    const id = c.id,
      d = pages[id] || {}
    if (!d.intro || !d.tips) throw Error('Missing studio configuration for ' + id)
    const md = fs.readFileSync('docs/components/' + id + '.md', 'utf8')
    const sections = [],
      help = []
    let title = c.name,
      collect = false
    for (const line of md.split('## API').pop().split('\n')) {
      if (line.startsWith('##')) title = clean(line.replace(/^#+ */, ''))
      if (!line.startsWith('|')) {
        collect = false
        continue
      }
      const fields = cells(line)
      if (fields[0] === '属性') {
        sections.push({ title, rows: [] })
        collect = true
        continue
      }
      if (collect && !/^:?-+/.test(fields[0])) {
        if (fields.length !== 4) throw Error('Malformed API row: ' + id + ' ' + line)
        sections.at(-1).rows.push(fields)
      }
    }
    if (!sections.length) throw Error(id)
    for (const row of d.api || []) {
      const [group, attr] = String(row[0]).split('.')
      const target = attr ? sections.find((s) => s.title === group) : sections[0]
      if (!target) continue
      if (attr) row[0] = attr
      let item = target.rows.find((r) => r[0] === row[0])
      if (item) item.splice(0, 4, ...row)
      else target.rows.push(row)
    }
    for (const match of md.matchAll(/^## (可访问性|选择行为|键盘操作)\s*\n([^#]+)/gm)) {
      help.push(
        ...match[2]
          .split('\n')
          .map((s) => clean(s.replace(/^[-*] /, '')))
          .filter(Boolean),
      )
    }
    total += sections.reduce((n, s) => n + s.rows.length, 0)
    if (extra[id]) {
      const name = 'Inline' + embedded.length
      const src = c.source
        .replace('offsetTop={0}', '')
        .replace('visibilityHeight={36}', '')
        .replace('tooltip="添加行程"', '')
        .replace('type="info"', '')
      const edited = src
        .replace('<' + c.name, '<' + c.name + ' {...props}')
        .replace(
          /export default function (Example|Demo)\(\)/,
          'export default function Demo(props:any)',
        )
      fs.writeFileSync('studio/.generated/' + name + '.tsx', edited)
      embedded.push('import ' + name + ' from "./' + name + '"')
      renderers.push(name)
      Object.assign(c, {
        inline: src,
        controls: extra[id],
        intro: d.intro,
        tips: d.tips,
        sections,
        help,
      })
      continue
    }
    const template = d.template || ''
    const names = [...new Set(Array.from(template.matchAll(/<([A-Z]\w*)\b/g), (m) => m[1]))]
    names.forEach((name) => imports.add(name))
    if (template) live++
    renderers.push(
      template
        ? '(props:any)=>(' + template.replace(/<[A-Z]\w*/, (s) => s + ' {...props}') + ')'
        : 'null',
    )
    Object.assign(c, {
      intro: d.intro || '',
      tips: d.tips || '',
      template,
      controls: d.controls || {},
      names,
      sections,
      help,
    })
  }
  console.log('Docs:', Object.keys(pages).length, 'interactive templates:', live, 'API:', total)
  fs.writeFileSync(
    'studio/.generated/live.tsx',
    embedded.join('\n') +
      '\n' +
      "import React from 'react'\nimport {" +
      [...imports].join(',') +
      "} from '@wuyangfan/nova-ui'\nexport default [\n" +
      renderers.join(',\n') +
      '\n]',
  )
}
