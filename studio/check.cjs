const fs = require('node:fs')
const assert = require('node:assert/strict')
const ids = fs
  .readdirSync('docs/components')
  .filter((f) => f.endsWith('.md'))
  .map((f) => f.slice(0, -3))
assert.equal(ids.length, 75)
const pages = [
  'index.html',
  ...ids.flatMap((id) => ['components/' + id + '/index.html', 'components/' + id + '.html']),
]
for (const relative of pages) {
  const html = fs.readFileSync('docs/dist/' + relative, 'utf8')
  assert.match(html, /class="studio"/, relative)
  const assets = [...html.matchAll(/(?:href|src|data-runner)="\/react-ui-library\/(sunrise-[\w.-]+)"/g)]
  assert.equal(assets.length, 3, relative)
  for (const [, asset] of assets) assert.ok(fs.statSync('docs/dist/' + asset).size > 1000, asset)
}
console.log('Verified', pages.length, 'Sunrise routes including legacy aliases.')
