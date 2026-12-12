import React from 'react'
import { Card, Button } from '@wuyangfan/nova-ui'

export default function Example() {
  const art = (i = 0) =>
    'data:image/svg+xml;charset=utf-8,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 360" width="720" height="360"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="${['#94c5d2', '#fc9976', '#504970'][i]}"/><stop offset=".75" stop-color="#ffedce"/></linearGradient><filter id="f"><feTurbulence baseFrequency=".47" numOctaves="3" stitchTiles="stitch"/></filter></defs><rect width="720" height="360" fill="url(#s)"/><circle cx="${[500, 240, 370][i]}" cy="131" r="81" fill="${['#f04920', '#ffe8b3', '#f5f0d9'][i]}"/><path fill="#68888d" d="M0 148L65 165L200 284L518 222L640 163L720 188V300H0Z"/><path d="M0 270L193 169L265 93H301L384 170L603 264Z" fill="#22394e"/><path d="M193 169L265 93H301L384 170L302 121L319 154L275 124L237 166L254 130Z" fill="#fff4d9"/><path d="M0 188L237 272L420 272L720 197V359H0Z" fill="#0c2837"/><path d="M0 270H720V300L550 305L604 317L480 329L531 360H210L260 330L82 314L152 293L0 288Z" fill="#91b2bd"/><path d="M300 271H644L396 277L576 285L438 287L548 297L416 304L485 307L446 322L367 306L472 294L300 290L445 284Z" fill="#ffe3b0"/><g stroke="#243847" fill="none" stroke-width="2"><path d="M90 86q9 0 12 6q6-7 13-6M130 70q9 0 12 6q6-7 13-6"/></g><rect filter="url(#f)" opacity=".24" width="720" height="360"/></svg>`,
    )
  const [saved, save] = React.useState(false)
  return (
    <Card
      className="nv-postcard"
      hoverable
      title="富士山 · 日出"
      cover={<img src={art()} alt="湖畔日出" />}
      extra={
        <Button variant="ghost" size="sm" aria-pressed={saved} onClick={() => save(!saved)}>
          {saved ? '♥ 已收藏' : '♡ 收藏'}
        </Button>
      }
    >
      河口湖 · 05:46
    </Card>
  )
}
