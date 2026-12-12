module.exports = {
  table: {
    intro: '把一组航班按列对齐，支持关键词检索、排序和自选显示列。',
    tips: '为每行指定稳定的 rowKey，排序后仍能识别同一条记录。搜索会查看数据源中的所有字段，包括隐藏列。',
    template:
      "<Table rowKey=\"id\" emptyText=\"没有匹配的航班\"\n  columns={[\n    { key: 'id', title: '航班', sorter: (a, b) => String(a.id).localeCompare(String(b.id)) },\n    { key: 'city', title: '目的地' },\n    { key: 'time', title: '起飞' }\n  ]}\n  dataSource={[\n    { id: 'NV 074', city: '东京', time: '08:30' },\n    { id: 'NV 026', city: '大阪', time: '09:45' },\n    { id: 'NV 128', city: '札幌', time: '13:30' }\n  ]}\n/>",
    controls: {
      title: '今日航班',
      searchable: true,
      columnConfigurable: true,
    },
    api: [
      [
        'rowKey',
        '指定主键字段或根据行数据计算唯一标识',
        'keyof T & string | ((record: T, index: number) => string)',
        '行索引',
      ],
      ['title', '表格工具栏标题', 'ReactNode', '-'],
      ['emptyText', '无匹配行时显示的内容', 'ReactNode', "'No data'"],
    ],
  },
  list: {
    intro: '按统一行距展示连续记录，可增加标题、描述，也可以切换成加载状态。',
    tips: '有头像、标题和说明时使用默认行布局。需要完全自定义一行时传入 renderItem。',
    template:
      "<List dataSource={[\n  { key: 'a', content: '08:30 · 上海虹桥出发' },\n  { key: 'b', content: '12:25 · 东京羽田抵达' }\n]}/>",
    controls: {
      header: '出行计划',
      size: ['md', 'sm', 'lg'],
      bordered: true,
      loading: false,
    },
  },
  card: {
    intro: '将一段独立信息放在同一张卡片中，标题、正文和操作各有位置。',
    tips: '可点击卡片可以开启 hoverable。该属性只调整悬停阴影，实际操作应由链接或按钮承接。',
    template: '<Card>航班 NV 074 · 08:30 从上海虹桥出发</Card>',
    controls: {
      title: '东京之旅',
      size: ['default', 'small'],
      bordered: true,
      loading: false,
    },
  },
  carousel: {
    intro: '在固定区域逐张浏览内容，可点击箭头、选择指示点或用方向键切换。',
    tips: '播放时将鼠标移入可暂时暂停。键盘焦点进入内容后会持续暂停，需用播放按钮重新启动。',
    template:
      "<Carousel aria-label=\"旅途光影\"\n  items={['晨曦', '日落', '月夜'].map((title, i) => (\n    <div key={title} style={{\n      padding: '64px 0', textAlign: 'center', fontSize: 24, color: '#fff',\n      background: ['#326863', '#b63f21', '#243752'][i]\n    }}>{title}</div>\n  ))}\n/>",
    controls: {
      arrows: true,
      dots: true,
      autoplay: false,
      autoplaySpeed: [3000, 2000, 5000],
    },
  },
  tag: {
    intro: '用短标签标记状态，或将已选条件做成可移除的小块。',
    tips: '点击关闭默认移除整个标签。需要先确认时，在 onClose 中调用 event.preventDefault()。',
    template: '<Tag closeAriaLabel="移除筛选条件" />',
    controls: {
      children: '靠窗',
      color: ['success', 'default', 'warning', 'danger'],
      closable: true,
    },
  },
  badge: {
    intro: '为收件箱、头像等入口附上数量或圆点，提示还有内容待处理。',
    tips: '数值达到上限后可显示简写。给圆点传入 badgeLabel，便于读屏用户理解提醒内容。',
    template: '<Badge badgeLabel="未读提醒"><span style={{padding: 9}}>收件箱</span></Badge>',
    controls: {
      count: [26, 0, 5, 120],
      overflowCount: [9, 99],
      status: ['processing', 'success', 'warning', 'error', 'default'],
      dot: false,
    },
  },
  avatar: {
    intro: '用头像或名称的首字符标识旅客，尺寸可随列表密度调整。',
    tips: '没有图片时省略 src 并填写 name。给出图片地址时请提供有意义的 alt。',
    template: '<Avatar />',
    controls: {
      name: '林秋',
      size: [48, 32, 40, 64, 84],
    },
  },
  image: {
    intro: '让内嵌图片可点击放大，也可以关闭预览并只显示原图。',
    tips: '开启预览后，用 Enter 或空格打开大图，按 Esc 返回。alt 应描述图片内容。',
    template:
      '<Image src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20300%22%20width%3D%22600%22%20height%3D%22300%22%3E%3Cpath%20fill%3D%22%23aacece%22%20d%3D%22M0%200h600v300H0z%22%2F%3E%3Ccircle%20cx%3D%22395%22%20cy%3D%22117%22%20r%3D%2278%22%20fill%3D%22%23db4b29%22%2F%3E%3Cpath%20fill%3D%22%23264c61%22%20d%3D%22M0%20232%20211%2081%20425%20217%20600%20163V300H0%22%2F%3E%3Cpath%20fill%3D%22%23fff5dc%22%20d%3D%22M146%20127%20211%2081%20282%20126%20225%20110%20242%20137%20207%20108%20174%20135%20186%20112Z%22%2F%3E%3Cpath%20fill%3D%22%23132d33%22%20d%3D%22m0%20156%20237%20103%20175-33%20188-26v100H0%22%2F%3E%3C%2Fsvg%3E" />',
    controls: {
      width: [240, 160, 200, 320],
      preview: true,
      alt: '雪峰旁升起一轮红日',
    },
    api: [
      ['width', '缩略图显示宽度', 'number | string', '-'],
      ['height', '缩略图显示高度', 'number | string', '-'],
    ],
  },
  pagination: {
    intro: '将一组记录按页拆分，用上一页、下一页或页码切换浏览位置。',
    tips: '页数根据 total 与 pageSize 计算。如果传入 current，需在 onChange 中同步更新当前页。',
    template: '<Pagination />',
    controls: {
      total: [50, 20, 30, 60],
      pageSize: [10, 15, 20],
    },
  },
  progress: {
    intro: '显示任务的完成比例，配合颜色区分正常、完成和异常状态。',
    tips: '进度值会限制在 0 到 100 之间。若关闭 showInfo，仍应使用 aria-label 描述正在进行的任务。',
    template: '<Progress aria-label="导出行程单" />',
    controls: {
      percent: [65, 0, 25, 50, 85, 100],
      status: ['normal', 'success', 'exception'],
      showInfo: true,
    },
  },
  statistic: {
    intro: '突出显示一项指标，把标题、数值和单位分开排版。',
    tips: '保持 value 为原始值，使用 formatter 处理分组符与小数位，这样单位可单独更换。',
    template: '<Statistic />',
    controls: {
      title: '本月里程',
      value: '3,620',
      suffix: 'km',
    },
  },
  descriptions: {
    intro: '将标签和对应的值成组排列，便于快速核对同一份记录的多个字段。',
    tips: 'columns 设置固定列数。在手机上优先选一到两列，给较长的值留出换行空间。',
    template:
      "<Descriptions items={[\n  { key: 'a', label: '航班', children: 'NV 074' },\n  { key: 'b', label: '起飞', children: '08:30' },\n  { key: 'c', label: '座位', children: '16A' },\n  { key: 'd', label: '登机口', children: 'A12' }\n]}/>",
    controls: {
      columns: [2, 1, 3, 4],
    },
  },
  empty: {
    intro: '没有内容时，说明当前列表为什么为空，并提示下一步可以尝试的操作。',
    tips: '嵌在已有边框的表格中时，可开启 simple 去掉重复边框。操作按钮可以直接放在 children 中。',
    template: '<Empty image={<span style={{color: "#c44524"}}>◎</span>} />',
    controls: {
      description: '没有符合条件的航班',
      simple: false,
      children: '试试其他日期',
    },
    api: [['children', '说明下方的提示或操作区', 'ReactNode', '-']],
  },
  result: {
    intro: '在流程结束时显示结果，帮助用户判断是否需要继续操作。',
    tips: '切换 status 时同步修改标题和说明，确保看不到颜色或图标时也能判断结果。',
    template: '<Result />',
    controls: {
      status: ['success', 'info', 'warning', 'error'],
      title: '值机成功',
      subTitle: '座位 16A · 请前往 A12 登机口',
    },
    api: [['status', '结果状态', '"success" | "error" | "warning" | "info"', "'info'"]],
  },
  timeline: {
    intro: '用一条时间线串起旅途中的关键事件，可在正序与倒序之间切换。',
    tips: 'reverse 会翻转传入的数组顺序，不会解析时间。展示前请先按实际发生时间整理好 items。',
    template:
      "<Timeline items={[\n  { key: 'a', title: '完成值机', timestamp: '06:50', color: 'success' },\n  { key: 'b', title: '开始登机', timestamp: '08:00' },\n  { key: 'c', title: '预计抵达', timestamp: '12:25' }\n]}/>",
    controls: {
      reverse: false,
    },
  },
  qrcode: {
    intro: '把链接或短文本编码成可扫描的二维码，在设备之间传递信息。',
    tips: '保留码图四周的白边。内容越长，建议使用越大的 size，并用手机实测扫码效果。',
    template: '<QRCode aria-label="行程资料二维码" />',
    controls: {
      value: ['https://wyf027.github.io/react-ui-library/', 'NV 074 · 16A', 'Nova UI'],
      size: [160, 128, 192, 216],
    },
  },
  'image-preview': {
    intro: '通过可聚焦的缩略图打开大图，浏览结束后把焦点还给原来的图片。',
    tips: 'width 和 height 设置缩略图的尺寸。打开预览后可以点击遮罩、关闭按钮或按 Esc 退出。',
    template:
      '<ImagePreview src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20600%20300%22%20width%3D%22600%22%20height%3D%22300%22%3E%3Cpath%20fill%3D%22%23aacece%22%20d%3D%22M0%200h600v300H0z%22%2F%3E%3Ccircle%20cx%3D%22395%22%20cy%3D%22117%22%20r%3D%2278%22%20fill%3D%22%23db4b29%22%2F%3E%3Cpath%20fill%3D%22%23264c61%22%20d%3D%22M0%20232%20211%2081%20425%20217%20600%20163V300H0%22%2F%3E%3Cpath%20fill%3D%22%23fff5dc%22%20d%3D%22M146%20127%20211%2081%20282%20126%20225%20110%20242%20137%20207%20108%20174%20135%20186%20112Z%22%2F%3E%3Cpath%20fill%3D%22%23132d33%22%20d%3D%22m0%20156%20237%20103%20175-33%20188-26v100H0%22%2F%3E%3C%2Fsvg%3E" />',
    controls: {
      width: [200, 120, 160, 240],
      height: [120, 80, 100, 140],
      alt: '湖畔日出',
    },
    api: [['alt', '缩略图及预览大图的替代文本', 'string', "'preview'"]],
  },
  'virtual-list': {
    intro: '长列表只渲染滚动窗口附近的行，即使有上千条记录也能逐段浏览。',
    tips: '该组件按固定行高计算滚动位置。请让 itemHeight 包含内边距和边框，避免多行文字溢出。',
    template:
      "<VirtualList aria-label=\"航班列表\" tabIndex={0}\n  items={Array.from({length: 1000}, (_, i) => 'NV ' + (1000 + i))}\n  renderItem={(item, i) => String(item) + ' · ' + ['东京', '大阪', '札幌'][i % 3]}\n/>",
    controls: {
      itemHeight: [44, 40, 52, 60],
      height: [220, 140, 180, 280],
    },
    api: [
      ['renderItem', '按行数据与原始索引渲染内容', '(item: unknown, index: number) => ReactNode', '-'],
    ],
  },
  tabs: {
    intro: '在同一区域切换不同内容，保留当前页面的阅读位置。',
    tips: '方向键会切换并聚焦下一个可用标签，Home 和 End 可直达首尾。禁用的标签会被跳过。',
    template:
      "<Tabs items={[\n  { key: '去程', label: '去程', content: '08:30 · 上海虹桥 → 东京羽田' },\n  { key: '返程', label: '返程', content: '16:00 · 东京羽田 → 上海虹桥' },\n  { key: '行李', label: '行李', content: '每人可托运 23 kg' }\n]}/>",
    controls: {
      defaultActiveKey: ['去程', '返程', '行李'],
    },
    api: [['defaultActiveKey', '非受控模式的初始激活项', 'string', '首个可用项']],
  },
  menu: {
    intro: '将同一层级的入口排成横向或纵向菜单，突出当前选项。',
    tips: '横向菜单用左右键切换，纵向菜单用上下键切换。传入 selectedKey 后要通过 onChange 更新选中项。',
    template:
      "<Menu items={[\n  { key: 'explore', label: '探索' },\n  { key: 'trips', label: '行程' },\n  { key: 'saved', label: '收藏' }\n]}/>",
    controls: {
      mode: ['horizontal', 'vertical'],
    },
    api: [['mode', '排列方向及对应的方向键行为', "'horizontal' | 'vertical'", "'vertical'"]],
  },
  breadcrumb: {
    intro: '在当前页上方给出层级路径，点击上级名称可以返回相应页面。',
    tips: '当前页通常不需要链接。默认将最后一项视为当前页，必要时可用 current 显式指定。',
    template:
      "<Breadcrumb items={[\n  { key: 'home', label: '首页', href: '#home' },\n  { key: 'gallery', label: '组件', href: '#gallery' },\n  { key: 'here', label: '面包屑' }\n]}/>",
    controls: {
      separator: ['/', '›', '→', '·'],
    },
  },
  dropdown: {
    intro: '把低频操作放进下拉菜单，用一个入口节省工具栏空间。',
    tips: '组件会在 trigger 外生成按钮，传入文字或 span 可以避免嵌套按钮。按 Esc 可收起菜单并回到触发按钮。',
    template:
      "<Dropdown options={[\n  { key: 'tabs', label: '标签页 Tabs' },\n  { key: 'menu', label: '菜单 Menu' },\n  { key: 'steps', label: '步骤条 Steps' }\n]} onChange={key => { window.location.hash = '#docs/' + key }} />",
    controls: {
      trigger: '查看相关组件 ⌄',
      defaultOpen: false,
    },
    api: [['defaultOpen', '初始化时是否展开', 'boolean', 'false']],
  },
  steps: {
    intro: '用一列有顺序的节点标出当前流程走到了哪一步。',
    tips: 'current 从 0 开始。步骤条只展示进度，实际前进、返回和校验由外部按钮控制。',
    template:
      "<Steps items={[\n  { key: 'seat', title: '选座' },\n  { key: 'check', title: '值机' },\n  { key: 'gate', title: '登机' }\n]}/>",
    controls: {
      current: [1, 0, 2],
    },
  },
  collapse: {
    intro: '把长说明拆成可展开的标题，按需阅读一条或对照多条内容。',
    tips: '开启 accordion 后，展开一个面板会收起其余面板。需要同时查看多个答案时请关闭它。',
    template:
      "<Collapse defaultActiveKey={['seat']} items={[\n  { key: 'seat', title: '如何选座？', content: '在行程详情中选择座位。' },\n  { key: 'gate', title: '在哪里登机？', content: '请查看登机牌上的登机口编号。' }\n]}/>",
    controls: {
      accordion: true,
    },
  },
  tree: {
    intro: '逐层展开相册或目录，用键盘也能穿梭于不同层级。',
    tips: '向右键展开当前分支或进入子节点，向左键收起分支或返回父节点。节点 key 需要在整棵树内唯一。',
    api: [
      ['defaultExpandedKeys', '非受控模式初始展开的节点', 'string[]', '[]'],
      ['onExpand', '展开或折叠后回传全部展开项', '(keys: string[]) => void', '-'],
    ],
  },
  anchor: {
    intro: '将同一页的多个段落做成目录，点击标题可以直达相应内容。',
    tips: '将每个 href 写成对应标题的 #id。若正文有独立的滚动区域，可以拦截链接点击并滚动该容器。',
  },
  affix: {
    intro: '内容滚动时，把标题或操作区保留在可见区域的上沿。',
    tips: '固钉依赖 CSS sticky 定位。先确认最近的滚动容器有足够高度，再用 offsetTop 为上方工具栏留出空间。',
  },
  'back-top': {
    intro: '浏览长列表时，滚过指定距离就能看到返回顶部按钮。',
    tips: '列表在面板内独立滚动时，使用 target 返回面板元素，避免把整个页面一起滚回顶部。',
    api: [['visibilityHeight', '滚动位置严格大于该像素值时显示按钮', 'number', '200']],
  },
  'float-button': {
    intro: '把常用操作固定在视口边缘，滚动页面时仍能快速触达。',
    tips: '默认使用固定定位。要让按钮停留在局部示例中，请将父容器设为相对定位，并覆盖按钮为绝对定位。',
    api: [
      ['children', '未指定 icon 时的按钮内容', 'ReactNode', "'+'"],
      ['onClick', '用户点击按钮时调用', '(event: MouseEvent<HTMLButtonElement>) => void', '-'],
    ],
  },
}
