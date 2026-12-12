export function draw(art, c) {
  let t = art.getContext('2d'),
    seed = 38,
    r = () => (seed = (seed * 16807) % 2147483647) / 2147483647,
    night = false
  function rect(x, y, w, h, col) {
    t.fillStyle = col
    t.fillRect(x, y, w, h)
  }
  let sky = t.createLinearGradient(0, 0, 0, 390)
  sky.addColorStop(0, night ? '#0b161f' : '#a7ccda')
  sky.addColorStop(0.65, night ? '#555774' : '#fae6c7')
  sky.addColorStop(1, night ? '#dea68c' : '#ffc79f')
  rect(0, 0, 960, 560, sky)
  t.beginPath()
  t.arc(621, 224, 123, 0, 7)
  t.fillStyle = night ? '#f4ffe0' : c
  t.fill()
  for (let i = 0; i < 80; i++) rect(r() * 950, 144 + r() * 196, 8 + r() * 200, r() * 5, '#fff6df55')
  function hill(x0, y0, scale, col, snow) {
    t.fillStyle = col
    t.beginPath()
    t.moveTo(0, 560)
    let wave = 0,
      ys = []
    for (let x = 0; x <= 960; x++) {
      wave = (wave + (r() - 0.5) * 3) * 0.93
      let dist = Math.abs(x - x0),
        y = y0 + Math.pow(Math.max(0, dist - 37), 0.79) * scale + wave + Math.sin(x / 22) * 3
      ys.push(y)
      t.lineTo(x, y)
    }
    t.lineTo(960, 560)
    t.fill()
    if (snow)
      for (let j = 0; j < 900; j++) {
        let x = Math.floor(x0 + r() * 300 - 150),
          len = r() * r() * 90 + 8
        let dx = (x - x0) / 85
        t.fillStyle = x > x0 ? '#e3e2d9' : '#fff9de'
        t.beginPath()
        t.moveTo(x, ys[x])
        t.lineTo(x + 7, ys[x])
        t.lineTo(x + dx * len + r() * 12, len + ys[x])
        t.fill()
      }
  }
  hill(872, 272, 1.1, '#778fa1')
  hill(345, 154, 1.88, '#28466c', true)
  hill(80, 304, 0.85, '#416383')
  hill(980, 315, 0.55, '#193857')
  hill(0, 350, 0.48, '#112d48')
  rect(0, 407, 960, 153, '#86afc1')
  for (let i = 0; i < 1700; i++) {
    let x = r() * 1000 - 50,
      y = 408 + r() * 152
    rect(
      x,
      y,
      r() * 90,
      1 + r() * 4,
      Math.abs(x - 575) < r() * 125
        ? r() < 0.46
          ? c
          : '#fff1cd'
        : r() < 0.6
          ? '#20476299'
          : '#fff1cb88',
    )
  }
  hill(-65, 408, 0.66, '#112d48')
  hill(1040, 389, 0.76, '#0b243b')
  for (let j = 0; j < 120; j++) {
    let x = r() * 235 + (j % 2 ? 805 : -87),
      y = x < 480 ? 430 + x * 0.25 : 429 + (960 - x) * 0.3,
      h = r() * 90 + 15
    t.fillStyle = '#0b243b'
    for (let i = 1; i <= 5; i++) {
      t.beginPath()
      t.moveTo(x, y - h + (i * h) / 7)
      t.lineTo(x - i * 2, y - h + (i * h) / 7 + 40)
      t.lineTo(x + i * 2, y - h + (i * h) / 7 + 40)
      t.fill()
    }
  }
  for (let i = 0; i < 28000; i++)
    rect(r() * 960, r() * 560, r() * 4, r() * 4, r() < 0.5 ? '#fff5dc38' : '#142a4330')
  t.strokeStyle = '#102a41'
  t.lineWidth = 3
  for (let [x, y] of [
    [786, 187],
    [833, 160],
    [739, 155],
  ]) {
    t.beginPath()
    t.moveTo(x - 15, y - 6)
    t.quadraticCurveTo(x - 7, y - 8, x, y)
    t.quadraticCurveTo(x + 6, y - 8, x + 15, y - 8)
    t.stroke()
  }
}
