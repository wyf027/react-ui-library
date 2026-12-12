# Table 表格

用表格展示结构化数据，支持本地搜索、列显隐、筛选、排序和分页。

[在线预览](https://wyf027.github.io/react-ui-library/components/table/) · [API 参考](../../../../../../docs/components/table.md#api)

## 搜索航班

输入城市名称可以过滤航班，点击「航班」列标题可以切换排序。

```tsx
import { Table } from '@wuyangfan/nova-ui'
import '@wuyangfan/nova-ui/styles.css'

export default function Flights() {
  return (
    <Table
      title="航班动态"
      rowKey="id"
      searchable
      columnConfigurable
      columns={[
        {
          key: 'id',
          title: '航班',
          sorter: (a, b) => String(a.id).localeCompare(String(b.id)),
        },
        { key: 'city', title: '目的地' },
      ]}
      dataSource={[
        { id: 'NV 074', city: '东京' },
        { id: 'NV 026', city: '大阪' },
      ]}
    />
  )
}
```

## 使用建议

- `rowKey` 应指向每行稳定且唯一的标识。列的 `key` 对应记录中的字段名。
- 用列的 `filters` 提供筛选选项，用 `pagination.onChange` 响应分页变化。

[列类型](./Table.types.ts) · [表格样式](./tableClassNames.ts)
