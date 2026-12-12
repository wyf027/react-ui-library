const sizes = ['md', 'sm', 'lg']
const tones = ['info', 'success', 'warning', 'error']
const dialog = [
  ['open', '是否显示，由调用方控制', 'boolean', 'false'],
  ['title', '对话框标题', 'string', '—'],
  ['onClose', '点击关闭、遮罩或按 Escape 时触发', '() => void', '—'],
  ['children', '面板正文和操作区', 'ReactNode', '—'],
]
const tiles =
  '<span className="sun-tile">上海</span><span className="sun-tile">东京</span><span className="sun-tile">大阪</span>'
const chips = tiles.replaceAll('sun-tile', 'sun-chip')

module.exports = {
  layout: {
    intro: '把顶栏、侧栏和可滚动的内容区组合成页面骨架。',
    tips: '外层使用纵向布局放置顶栏，内层切换为 horizontal 并排放置侧栏与内容。嵌入卡片时记得覆盖默认最小高度。',
    template:
      '<Layout style={{minHeight:0, gap:8, padding:12, borderRadius:12}}><LayoutHeader>Nova Air</LayoutHeader><LayoutContent component="section">我的行程</LayoutContent></Layout>',
    controls: { direction: ['vertical', 'horizontal'] },
  },
  container: {
    intro: '控制正文的阅读宽度，让不同屏幕上的内容都留出合适的页边距。',
    tips: 'fluid 会取消最大宽度限制，水平内边距仍然生效。试试将 padding 切到 none。',
    template:
      '<Container style={{background:"var(--canvas)", borderRadius:14}}><div className="sun-tile">东京 · 城市漫游</div></Container>',
    controls: {
      padding: ['lg', 'md', 'sm', 'none'],
      verticalPadding: ['md', 'lg', 'sm', 'none'],
      maxWidth: ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'],
      fluid: false,
    },
  },
  row: {
    intro: '让一组栅格列共享间距、换行规则和对齐方式。',
    tips: '使用 gap={[16, 8]} 可以把列间距设为 16px、行间距设为 8px。分配列宽时不必手动扣除间距。',
    template:
      '<Row style={{width:"100%"}}><Col span={3} className="sun-tile">上海</Col><Col span={3} className="sun-tile">东京</Col><Col span={3} className="sun-tile">大阪</Col></Row>',
    controls: {
      gap: [12, 0, 8, 16, 24],
      justify: ['start', 'center', 'end', 'between', 'around', 'evenly'],
    },
  },
  col: {
    intro: '以十二栏为基准指定内容宽度和左侧留白。',
    tips: '实际布局通常放在 Row 内。设置 flex 后会忽略 span 和 offset，适合需要自动填满剩余宽度的列。',
    template: '<Col className="sun-tile">东京</Col>',
    controls: { span: [6, 3, 4, 8], offset: [0, 1, 2, 3, 4] },
  },
  grid: {
    intro: '按指定列数排列等宽单元，剩余内容自动换到下一行。',
    tips: '列宽跟随容器伸缩，列数由 cols 指定。卡片文字较长时，可以减少列数。',
    template:
      '<Grid style={{width:"100%"}}>' +
      tiles +
      '<span className="sun-tile">京都</span><span className="sun-tile">奈良</span><span className="sun-tile">神户</span></Grid>',
    controls: { cols: [3, 2, 4], gap: [12, 4, 8, 16, 24] },
  },
  flex: {
    intro: '沿主轴排列元素，并分别控制两条轴线上的对齐方式。',
    tips: 'direction 优先于 vertical。反向排列只改变视觉顺序，键盘焦点仍按文档顺序移动。',
    template: '<Flex style={{width:"100%"}}>' + chips + '</Flex>',
    controls: {
      direction: ['row', 'column', 'row-reverse', 'column-reverse'],
      justify: ['between', 'start', 'center', 'end', 'around', 'evenly'],
      align: ['center', 'start', 'end', 'stretch'],
      gap: [8, 0, 16, 24],
    },
  },
  space: {
    intro: '为按钮、标签等相邻元素统一设置间距和分隔符。',
    tips: 'small、middle、large 分别对应 8、16、24px。双值数组按主轴、交叉轴的顺序指定间距。',
    template: '<Space>' + chips + '</Space>',
    controls: {
      size: ['small', 'middle', 'large'],
      direction: ['horizontal', 'vertical'],
      split: '·',
      wrap: true,
    },
  },
  divider: {
    intro: '用实线、虚线或点线标记内容分组，也可以在横线中嵌入标题。',
    tips: '分隔并排工具时使用 vertical。分割线的标题只会在横向模式下显示。',
    template: '<Divider />',
    controls: {
      variant: ['dashed', 'solid', 'dotted'],
      titlePlacement: ['center', 'start', 'end'],
      children: 'NV 074',
      plain: false,
    },
  },
  'split-pane': {
    intro: '按指定宽度比例并排展示两块内容，适合列表和详情的组合。',
    tips: 'ratio 接收 CSS 网格的两列定义。要实现拖动调整，需要由外部交互更新 ratio。',
    template:
      '<SplitPane style={{width:"100%"}} left={<div className="sun-tile">SHA</div>} right={<div className="sun-tile">HND</div>} />',
    controls: { ratio: ['1fr 2fr', '1fr 1fr', '2fr 1fr', '3fr 2fr'] },
  },
  button: {
    intro: '用主次样式区分操作优先级，提交期间切换为加载状态以避免重复点击。',
    tips: '在表单内提交要显式传 type="submit"。仅有图标的圆形按钮请提供 aria-label。',
    template: '<Button icon="→">保存行程</Button>',
    controls: {
      variant: ['solid', 'outline', 'ghost'],
      size: sizes,
      color: ['primary', 'neutral', 'danger'],
      shape: ['default', 'round'],
      iconPosition: ['end', 'start'],
      loading: false,
      disabled: false,
      block: false,
    },
    api: [
      ['variant', '按钮填充方式', "'solid' | 'outline' | 'ghost'", "'solid'"],
      ['size', '控件尺寸', "'sm' | 'md' | 'lg'", "'md'"],
      ['color', '操作语义', "'primary' | 'neutral' | 'danger'", "'primary'"],
      ['shape', '默认、胶囊或圆形，圆形适合纯图标按钮', "'default' | 'round' | 'circle'", "'default'"],
      ['block', '占满父容器宽度', 'boolean', 'false'],
      ['loading', '展示进度并禁止点击', 'boolean', 'false'],
      ['disabled', '禁用操作，链接模式下移除跳转目标', 'boolean', 'false'],
      ['icon', '文字旁的图标节点', 'ReactNode', '—'],
      ['iconPosition', '图标或加载指示器的位置', "'start' | 'end'", "'start'"],
      ['href', '传入字符串后渲染为链接', 'string', '—'],
      ['target', '链接打开方式，仅链接模式有效', 'string', '—'],
      ['type', '原生按钮行为，仅按钮模式有效', "'button' | 'submit' | 'reset'", "'button'"],
      [
        'onClick',
        '操作触发时执行，事件目标随渲染元素变化',
        'React.MouseEventHandler<HTMLButtonElement> | React.MouseEventHandler<HTMLAnchorElement>',
        '—',
      ],
      ['children', '按钮内容', 'ReactNode', '—'],
    ],
  },
  icon: {
    intro: '统一图标盒子的尺寸，让自定义 SVG 随文字颜色变化。',
    tips: 'name 只会写入 data-icon。图形由 children 提供，SVG 的宽高设为 100% 即可跟随 size。',
    template:
      '<Icon name="sun"><svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg></Icon>',
    controls: { size: [32, 16, 20, 24, 40, 48] },
  },
  typography: {
    intro: '用标题级别组织文章结构，搭配 Text 和 Paragraph 展示短文案与段落。',
    tips: 'Title 会输出对应级别的 h1 到 h5。按内容层级选择 level，单纯调整字号可使用 className。',
    template: '<Title />',
    controls: { level: [2, 1, 3, 4, 5], children: '富士山的第一缕光' },
    api: [
      ['level', 'Title 对应的标题级别', '1 | 2 | 3 | 4 | 5', '2'],
      ['children', 'Title、Text 或 Paragraph 的正文', 'ReactNode', '—'],
      ['className', '根元素扩展类名', 'string', '—'],
    ],
  },
  alert: {
    intro: '把重要变化放在相关内容附近，让用户直接看到原因和下一步。',
    tips: '开启 closable 后，关闭会隐藏当前实例。需要反复切换时由外层条件渲染重新挂载。',
    template: '<Alert />',
    controls: {
      type: tones,
      message: '登机口变更',
      description: '请前往 A12 登机口。',
      showIcon: true,
    },
    api: [
      ['type', '提示语义', "'info' | 'success' | 'warning' | 'error'", "'info'"],
      ['message', '必填提示内容', 'ReactNode', '—'],
      ['description', '补充说明', 'ReactNode', '—'],
      ['closable', '显示关闭按钮', 'boolean', 'false'],
      ['showIcon', '显示状态图标', 'boolean', 'true'],
      ['icon', '自定义图标', 'ReactNode', '—'],
      ['banner', '使用横幅布局', 'boolean', 'false'],
      ['action', '附加操作', 'ReactNode', '—'],
      ['closeIcon', '自定义关闭按钮内容', 'ReactNode', '✕'],
      ['closeAriaLabel', '关闭按钮可访问名称', 'string', 'Close alert'],
      ['onClose', '关闭时触发', '(event: React.MouseEvent<HTMLButtonElement>) => void', '—'],
    ],
  },
  modal: {
    intro: '在继续操作前集中确认一项决定，关闭后把焦点还给触发按钮。',
    tips: '将 open 绑定到状态，并在 onClose 中设为 false。打开后可用 Tab 在面板内循环切换焦点。',
    api: dialog,
  },
  drawer: {
    intro: '从屏幕边缘展开详情面板，保留用户在原列表中的位置。',
    tips: '侧向抽屉适合查看详细信息，窄屏上可改用 bottom。试试按 Escape 关闭并返回触发按钮。',
    api: [...dialog, ['placement', '抽屉出现的位置', "'left' | 'right' | 'top' | 'bottom'", "'right'"]],
  },
  toast: {
    intro: '用短暂的轻提示反馈操作结果，用户可以继续浏览当前页面。',
    tips: '计时结束会触发 onClose，调用方应同步关闭 open。duration 设为 0 时不自动计时。Message 与 Toast 共用同一实现。',
  },
  tooltip: {
    intro: '鼠标悬停或键盘聚焦时显示简短说明，按 Escape 可收起。',
    tips: '使用能接收焦点的触发元素。需要点击的链接或按钮更适合放在 Popover 中。',
    template: '<Tooltip><Button variant="outline">灵活票　ⓘ</Button></Tooltip>',
    controls: { content: '免费改签', placement: ['top', 'right', 'bottom', 'left'], disabled: false },
  },
  popover: {
    intro: '点击触发器展开补充信息，点击外部或按 Escape 收起。',
    tips: 'trigger 已包在原生按钮内，传入文字或 span 即可，避免重复嵌套按钮。',
    template: '<Popover />',
    controls: { trigger: '行李额度　＋', content: '随身 7 kg · 托运 20 kg' },
  },
  popconfirm: {
    intro: '在原操作旁就地确认，适合从列表移除某一项等简短决定。',
    tips: '只有明确点击确认才触发 onConfirm。点击外部或按 Escape 关闭时，请通过 onOpenChange 跟踪可见性。',
    api: [
      ['title', '确认标题', 'ReactNode', '—'],
      ['description', '说明后果', 'ReactNode', '—'],
      ['children', '触发元素', 'ReactElement', '—'],
      ['okText', '确认按钮文案', 'string', '确定'],
      ['cancelText', '取消按钮文案', 'string', '取消'],
      ['open', '受控显示状态', 'boolean', '—'],
      ['defaultOpen', '初始显示状态', 'boolean', 'false'],
      ['onOpenChange', '请求切换显示状态', '(open: boolean) => void', '—'],
      ['onConfirm', '点击确认时触发', '() => void', '—'],
      ['onCancel', '点击取消时触发', '() => void', '—'],
    ],
  },
  loading: {
    intro: '用行内进度图标和文字告诉用户当前正在处理什么。',
    tips: '用具体任务替代笼统的等待提示。状态区域默认使用 polite，避免频繁打断读屏。',
    template: '<Loading />',
    controls: { size: sizes, text: '正在查找航班…' },
  },
  spin: {
    intro: '在已有内容上显示等待状态，刷新完成后恢复原来的视图。',
    tips: '将 delay 设为 200 毫秒可减少快速请求时的闪烁。先关闭 spinning，再重新打开来观察延迟。',
    template:
      '<Spin><div className="sun-tile" style={{minHeight:116, minWidth:180}}>上海 → 东京</div></Spin>',
    controls: { spinning: true, size: sizes, tip: '更新中', delay: [0, 200, 500, 1000] },
  },
  skeleton: {
    intro: '在数据到达前预留头像、标题和段落的空间，减少内容跳动。',
    tips: '通过 paragraph={{ rows: 2 }} 调整占位行数。关闭 loading 后会直接展示子节点。',
    template: '<Skeleton style={{width:"100%"}}><div className="sun-tile">上海 → 东京</div></Skeleton>',
    controls: { loading: true, avatar: true, title: true, active: true },
  },
  notification: {
    intro: '用标题和详情展示需要留意的消息，用户可以读完后手动关闭。',
    tips: '默认持续显示。传入 open 时还要处理 onClose 并更新外部状态，否则点击关闭后仍会显示。',
  },
  tour: {
    intro: '将初次使用流程拆成几个步骤，支持前进、返回和提前退出。',
    tips: '步骤索引从 0 开始。受控使用时用 onChange 更新 current，并在 onClose 中同步关闭面板。',
    api: [
      ['steps', '每一步都要提供唯一 key 和标题 title，可附 description', 'TourStep[]', '—'],
      ['open', '受控显示状态', 'boolean', '—'],
      ['defaultOpen', '初始显示状态', 'boolean', 'false'],
      ['current', '当前步骤索引', 'number', '—'],
      ['defaultCurrent', '初始步骤索引', 'number', '0'],
      ['onChange', '请求切换步骤', '(current: number) => void', '—'],
      ['onClose', '完成或关闭时触发', '() => void', '—'],
    ],
  },
  watermark: {
    intro: '为预览内容添加浅色标识，同时保留正文的选择和点击操作。',
    tips: '水印绘制在内容下方。请给子元素使用透明背景，避免遮住水印。',
    template: '<Watermark style={{width:"100%",minHeight:140,padding:18,borderRadius:14}} />',
    controls: { content: 'NOVA AIR', children: 'NV 074　/　行程单' },
    api: [
      ['content', '水印文字', 'string', 'NOVA UI'],
      ['children', '被包裹的内容', 'ReactNode', '—'],
    ],
  },
}
