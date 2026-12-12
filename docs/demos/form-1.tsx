import React from 'react'
import { Button, Form, FormItem, Input } from '@wuyangfan/nova-ui'

export default function Demo() {
  const [ok, set] = React.useState(false)
  return (
    <div className="nv-example">
      <Form
        onChange={() => set(false)}
        initialValues={{ name: '', city: '' }}
        onSubmit={() => set(true)}
      >
        <FormItem
          name="name"
          label="旅客姓名"
          rules={[{ required: true, message: '请填写旅客姓名' }]}
        >
          <Input placeholder="林晓" />
        </FormItem>
        <FormItem name="city" label="目的地" rules={[{ required: true, message: '请填写目的地' }]}>
          <Input placeholder="东京" />
        </FormItem>
        <Button type="submit" block>
          {ok ? '已保存示例行程 ✓' : '保存行程'}
        </Button>
      </Form>
    </div>
  )
}
