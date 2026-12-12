import React from 'react'
import { Upload } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [list, set] = React.useState<import('@wuyangfan/nova-ui').UploadFileItem[]>([])
  return (
    <div className="nv-example">
      <Upload multiple triggerText="点击或拖入旅行照片" fileList={list} onChange={set} />
      <div className="nv-row">
        <small>仅在本机预览文件名</small>
        {list.length > 0 && (
          <button type="button" onClick={() => set([])}>
            清空
          </button>
        )}
      </div>
    </div>
  )
}
