// Preview the same base path and files that GitHub Pages serves.
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const base = '/react-ui-library/'
const root = path.resolve('docs/dist')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
}
const port = Number(process.env.PORT || 8137)
http
  .createServer((req, res) => {
    const { pathname } = new URL(req.url, 'http://localhost')
    if (pathname === '/') {
      res.writeHead(302, { Location: base }).end()
      return
    }
    let file = path.resolve(root, pathname.slice(base.length))
    if (!pathname.startsWith(base) || !(file === root || file.startsWith(root + path.sep))) {
      res.writeHead(404).end()
      return
    }
    if (fs.statSync(file, { throwIfNoEntry: false })?.isDirectory())
      file = path.join(file, 'index.html')
    if (!fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
      res.writeHead(404).end()
      return
    }
    res.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream')
    fs.createReadStream(file).pipe(res)
  })
  .listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port + base))
