import React from 'react'
import { QRCode } from '@wuyangfan/nova-ui'

export default function Example() {
  return (
    <div className="nv-stack">
      <QRCode
        size={136}
        value="https://wyf027.github.io/react-ui-library/"
        aria-label="Nova UI 文档二维码"
      />
      <div>
        <strong>Nova UI</strong>
        <br />
        扫码打开组件文档
      </div>
    </div>
  )
}
