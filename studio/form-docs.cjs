const size = ['md', 'sm', 'lg']
const disabled = ['disabled', '禁用交互', 'boolean', 'false']

module.exports = {
  input: {
    intro: '输入单行文本，搭配前后缀标明编号格式或计量单位。',
    tips: '只需要字符串时使用 onValueChange。需要读取光标位置时，用 onChange 接收原生输入事件。',
    template: '<Input placeholder="输入三位航班号" maxLength={3} />',
    controls: { label: '航班号', prefix: 'NV', size, disabled: false },
    api: [
      ['onChange', '输入事件，可读取选区和光标位置', 'ChangeEventHandler<HTMLInputElement>', '-'],
      ['maxLength', '输入字符长度上限', 'number', '-'],
      ['slotClassNames', '分别调整容器、标签、输入区和前后缀样式', 'SlotClassNames', '-'],
    ],
  },
  'input-number': {
    intro: '用加减按钮、方向键或直接输入调整数值，并在上下限处停止。',
    tips: '按 Home 或 End 可以直达设定的最小值或最大值。清空输入时，onChange 会收到 null。',
    template: '<InputNumber aria-label="乘客人数" defaultValue={2} min={1} max={12} />',
    controls: { step: [1, 2, 5], controls: true, size, disabled: false },
  },
  'auto-complete': {
    intro: '边输入边筛选建议，也可以保留列表以外的文本。',
    tips: '输入“东京”后用方向键移动，回车选中，Esc 收起。服务端已完成筛选时，可关闭 filterOption。',
    template: `<AutoComplete aria-label="目的地" options={[
  { value: "东京羽田 · HND" },
  { value: "东京成田 · NRT" },
  { value: "大阪关西 · KIX" }
]} />`,
    controls: {
      placeholder: '输入城市或机场代码',
      allowClear: true,
      filterOption: true,
      disabled: false,
    },
    api: [disabled],
  },
  select: {
    intro: '在固定列表中选择一项，沿用设备自带的选择菜单和键盘操作。',
    tips: 'placeholder 会生成一个值为空字符串的选项。为其他选项设置不同的非空 value。',
    template: `<Select options={[
  { label: "经济舱", value: "economy" },
  { label: "商务舱", value: "business" },
  { label: "头等舱 · 已售罄", value: "first", disabled: true }
]} />`,
    controls: { label: '舱位', placeholder: '请选择舱位', size, disabled: false },
    api: [['onNativeChange', '保留原生选择事件', 'ChangeEventHandler<HTMLSelectElement>', '-']],
  },
  checkbox: {
    intro: '逐项勾选清单，或单独确认一项设置。',
    tips: '点标签也能切换。使用 checked 管理选中状态时，在 onChange 中接收布尔值并回写。',
    template: '<Checkbox />',
    controls: {
      label: '携带随身行李',
      helperText: '每人限一件',
      defaultChecked: true,
      disabled: false,
    },
  },
  radio: {
    intro: '在同一组互斥选项中只保留一个选择。',
    tips: '同一组 Radio 使用相同的 name 和不同的 value。选中后，onChange 返回该项的字符串值。',
    template: '<Radio name="meal" value="vegan" />',
    controls: { label: '素食简餐', helperText: '提前一天预订', defaultChecked: false, disabled: false },
    api: [
      ['name', '同组单选框共用的名称', 'string', '-'],
      ['value', '选中时返回的选项值', 'string', '-'],
      ['checked', '受控选中状态', 'boolean', '-'],
      ['defaultChecked', '初始是否选中', 'boolean', 'false'],
      ['label', '可点击的选项标签', 'ReactNode', '-'],
      ['helperText', '辅助说明', 'ReactNode', '-'],
      ['error', '错误信息，优先于辅助说明', 'ReactNode', '-'],
      disabled,
      ['onChange', '选中选项后触发', '(value: string) => void', '-'],
    ],
  },
  switch: {
    intro: '立即启用或关闭一项设置，滑块位置和短文字一起反馈当前状态。',
    tips: '给开关设置稳定的 aria-label。开关内的两段状态文字仅用于视觉提示。',
    template: '<Switch aria-label="登机提醒" />',
    controls: { defaultChecked: true, checkedChildren: '开', unCheckedChildren: '关', disabled: false },
  },
  'date-picker': {
    intro: '通过浏览器的日期控件输入或选择一个日历日期。',
    tips: 'min 和 max 可以限制可选日期。界面显示格式随设备变化，回调使用 YYYY-MM-DD，清空后返回空字符串。',
    template: '<DatePicker aria-label="出发日期" />',
    controls: {
      defaultValue: ['2026-12-18', '2026-12-23', '2026-12-28'],
      min: ['2026-12-01', '2026-12-15'],
      max: ['2026-12-31', '2027-01-31'],
      disabled: false,
    },
    api: [
      ['value', '受控日期，格式为 YYYY-MM-DD', 'string', '-'],
      ['defaultValue', '初始日期', 'string', "''"],
      ['min', '允许选择的最早日期（含当天）', 'string', '-'],
      ['max', '允许选择的最晚日期（含当天）', 'string', '-'],
      disabled,
      ['onChange', '返回日期字符串或空字符串', '(value: string) => void', '-'],
    ],
  },
  'time-picker': {
    intro: '在两列中分别选择小时和分钟，选好分钟后收起面板。',
    tips: '12 小时制面板只列出 1 到 12，不区分上午和下午。航班时刻建议使用 24 小时制。',
    template: '<TimePicker aria-label="起飞时刻" />',
    controls: { format: ['24', '12'], placeholder: '选择起飞时间', size, disabled: false },
  },
  slider: {
    intro: '拖动滑块快速选取范围内的数值，再用方向键按步长微调。',
    tips: '让初始值与 step 对齐。外部已有数值和单位标签时，可关闭 showValue。',
    template: '<Slider aria-label="行李重量" defaultValue={20} min={0} />',
    controls: { max: [40, 60, 100], step: [1, 5, 10], showValue: true, disabled: false },
    api: [disabled],
  },
  rate: {
    intro: '点击星标给出整数评分，也可以通过键盘调整分数。',
    tips: '开启 allowClear 后，再次点击已选星级会将分数清零。可把 0 作为尚未评价的状态。',
    template: '<Rate aria-label="旅程评分" defaultValue={3} />',
    controls: { count: [5, 3, 6], allowClear: true, keyboard: true, disabled: false },
    api: [
      ['count', '总星数', 'number', '5'],
      ['value', '受控分数', 'number', '-'],
      ['defaultValue', '初始分数', 'number', '0'],
      ['allowClear', '再次点击当前星级可清零', 'boolean', 'true'],
      ['keyboard', '启用方向键等评分快捷键', 'boolean', 'true'],
      disabled,
      ['onChange', '返回新的整数分数', '(value: number) => void', '-'],
    ],
  },
  upload: {
    intro: '点选或拖入本地文件，收集文件名、大小和标识符。',
    tips: '选择文件只会触发 onChange。将返回的列表传给 fileList 才会显示文件名，组件不会自动上传到服务器。',
    template: '<Upload />',
    controls: {
      triggerText: '点选或拖入文件',
      multiple: true,
      accept: ['image/*', '.pdf', 'image/*,.pdf'],
      disabled: false,
    },
  },
  form: {
    intro: '用字段名关联输入和校验规则，在提交前集中检查数据。',
    tips: '试着留空提交，或输入一个字后移开焦点。切换 validateTrigger 可以比较不同的报错时机。',
    template: `<Form initialValues={{ city: "" }}>
  <FormItem name="city" label="目的地" rules={[
    { required: true, message: "请填写目的地" },
    { minLength: 2, message: "请至少输入两个字" }
  ]}>
    <Input placeholder="东京" />
  </FormItem>
  <Button type="submit" block>检查行程</Button>
</Form>`,
    controls: { validateTrigger: ['onSubmit', 'onBlur', 'onChange'], autoComplete: ['off', 'on'] },
    api: [
      ['initialValues', '以字段名为键的初始值', 'Record<string, unknown>', '{}'],
      ['validateTrigger', '触发字段校验的时机', "'onSubmit' | 'onBlur' | 'onChange'", "'onSubmit'"],
      ['autoComplete', '原生表单的自动填充偏好', "'on' | 'off'", '浏览器默认'],
      ['onSubmit', '校验通过后接收字段值', '(values: FormValues) => void', '-'],
    ],
  },
  calendar: {
    intro: '在完整月历上选择日期，用翻页按钮跨月查看。',
    tips: 'month 从 0 开始，11 代表十二月。方向键按天或周移动，按回车选定焦点日期。',
    template: '<Calendar />',
    controls: { year: [2026, 2027, 2028], month: [11, 0, 1, 5, 8] },
    api: [
      ['year', '起始年份', 'number', '选中日期或当前年'],
      ['month', '起始月份，从 0 到 11', 'number', '选中日期或当前月'],
      ['value', '受控日期，格式为 YYYY-MM-DD', 'string', '-'],
      ['onChange', '选定日期后返回 YYYY-MM-DD', '(date: string) => void', '-'],
    ],
  },
  transfer: {
    intro: '在可选和已选两列之间移动条目，随时查看两边的数量。',
    tips: '点击条目即可移到另一列。使用 targetKeys 受控时，保留 onChange 返回的完整键数组。',
    template: `<Transfer defaultTargetKeys={["京都"]} dataSource={[
  { key: "大阪", title: "大阪" },
  { key: "京都", title: "京都" },
  { key: "奈良", title: "奈良" }
]} />`,
    controls: { dir: ['ltr', 'rtl'] },
    api: [
      ['dir', '可选列与已选列的排列方向', "'ltr' | 'rtl' | 'auto'", '继承'],
      ['defaultTargetKeys', '初始已选项的键', 'string[]', '[]'],
      ['onChange', '移动条目后返回全部已选键', '(keys: string[]) => void', '-'],
    ],
  },
  cascader: {
    intro: '按层级逐步缩小范围。更改上一级时，后续选择会同步清除。',
    tips: 'onChange 的第一个数组是选项值路径，第二个数组是对应的标签路径，可分别用于保存和显示。',
    template: `<Cascader defaultValue={["east"]} options={[
  { label: "关东", value: "east", children: [
    { label: "东京", value: "tokyo" },
    { label: "横滨", value: "yokohama" }
  ] },
  { label: "关西", value: "west", children: [
    { label: "京都", value: "kyoto" },
    { label: "大阪", value: "osaka" }
  ] }
]} />`,
    controls: { dir: ['ltr', 'rtl'] },
    api: [
      ['options', '每级包含 label、value 和可选的 children、disabled', 'CascaderOption[]', '-'],
      ['value', '受控路径', 'string[]', '-'],
      ['defaultValue', '初始路径', 'string[]', '[]'],
      ['dir', '各级选择框的排列方向', "'ltr' | 'rtl' | 'auto'", '继承'],
      ['onChange', '依次返回值路径和标签路径', '(value: string[], labels: string[]) => void', '-'],
    ],
  },
  'tree-select': {
    intro: '在展开的树形列表中点选一个节点，在上方查看当前选择。',
    tips: '每个节点都要有全树唯一的 key。defaultValue 指向这个 key，而非显示用的 title。',
    template: `<TreeSelect data={[
  { key: "fuji", title: "富士山", children: [
    { key: "lake", title: "河口湖" },
    { key: "park", title: "大石公园" }
  ] }
]} />`,
    controls: { defaultValue: ['lake', 'park', 'fuji'], dir: ['ltr', 'rtl'] },
    api: [
      ['dir', '内容书写方向', "'ltr' | 'rtl' | 'auto'", '继承'],
      ['onChange', '选择后返回节点键', '(value: string) => void', '-'],
    ],
  },
  'color-picker': {
    intro: '打开设备自带的取色器选取颜色，并查看对应的十六进制色值。',
    tips: '给 defaultValue 传入六位十六进制颜色，例如 #d63c14。用 onChange 将选色同步到其他预览区域。',
    template: '<ColorPicker aria-label="票面颜色" />',
    controls: {
      defaultValue: ['#d63c14', '#147865', '#3654df', '#814aba'],
      showValue: true,
      disabled: false,
    },
    api: [disabled],
  },
  segmented: {
    intro: '将少量互斥选项平铺展示，适合切换行程类型或视图。',
    tips: '聚焦后用方向键选择相邻项。禁用的选项会被跳过，Home 和 End 可直达首尾可用项。',
    template: `<Segmented aria-label="行程类型" options={[
  { label: "单程", value: "one-way" },
  { label: "往返", value: "return" },
  { label: "多程", value: "multi" }
]} />`,
    controls: { defaultValue: ['return', 'one-way', 'multi'], disabled: false },
    api: [['defaultValue', '初始选项值', 'string', '首个可用项的值']],
  },
  mentions: {
    intro: '在多行消息中点选联系人，把提及内容插入光标所在位置。',
    tips: '按钮显示 label，插入正文的内容是 @ 加上 value。可将昵称用于展示，账号用于识别。',
    template: `<Mentions aria-label="旅伴消息" options={[
  { value: "lin", label: "小林" },
  { value: "luna", label: "Luna" }
]} />`,
    controls: {
      placeholder: '写下集合地点，点选旅伴',
      rows: [4, 6, 8],
      readOnly: false,
      disabled: false,
    },
    api: [
      ['placeholder', '空白时的输入提示', 'string', 'Type @ to mention...'],
      ['rows', '输入区可见行数', 'number', '浏览器默认'],
      ['readOnly', '允许选择和复制，禁止修改内容', 'boolean', 'false'],
      disabled,
    ],
  },
}
