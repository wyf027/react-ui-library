import React from 'react'
import { Button, Space } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [n, set] = React.useState(0),
    [fav, setFav] = React.useState(false),
    [pick, select] = React.useState(1)
  return (
    <div className="sun-stack">
      <Space>
        <Button
          loading={n === 1}
          iconPosition="end"
          icon={n === 2 ? '✓' : '→'}
          onClick={() => {
            set(1)
            setTimeout(() => set(2), 850)
          }}
        >
          {['保存行程', '保存中', '已保存'][n]}
        </Button>
        <Button
          variant="outline"
          onClick={() => setFav(!fav)}
          aria-pressed={fav}
        >
          {fav ? '♥ 已收藏' : '♡ 收藏'}
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            set(0)
            setFav(false)
          }}
        >
          重置
        </Button>
      </Space>
      <Space>
        {(['sm', 'md', 'lg'] as const).map((x, i) => (
          <Button
            key={x}
            color="neutral"
            size={x}
            shape="round"
            aria-pressed={pick === i}
            onClick={() => select(i)}
          >
            {['小号', '中号', '大号'][i]}
          </Button>
        ))}
        <Button disabled>已售罄</Button>
      </Space>
    </div>
  )
}
