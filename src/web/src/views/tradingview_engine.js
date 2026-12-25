// Pure calculation engine, 30 OHLCV indicators, Top 10 Pine Script v5 strategies,
// bilingual dictionary, and O2 backend data/drawing adapters for TradingViewWorkbench.

export const TV_I18N = {
  zh: {
    compare: '叠加', indicators: '指标', layer_all: '全部', layer_user: '手绘',
    adj_qfq: '前复权', adj_none: '不复权', adj_hfq: '后复权', adj_na: '无需复权', act_open_news: '查看快讯', param_up: '上涨色', param_down: '下跌色', param_color_main: '主线颜色', param_color_signal: '信号线颜色',
    scheme_global: '绿涨红跌', scheme_cn: '红涨绿跌',
    range_all: '全部', scale_log: 'log₁₀', scale_auto: '自动',
    pine_editor: 'Pine 编辑器', pine_tab_code: 'Pine v5', pine_tab_strat: '策略回测',
    pine_remove: '移除', pine_remove_title: '移除脚本', pine_add_chart: '添加到图表',
    pine_error: '编译失败', pine_empty: '请先输入 Pine 代码',
    pine_save: '保存', pine_save_title: '保存 Pine 脚本', pine_save_name: '脚本名称',
    pine_save_ph: '输入脚本名称（如：我的均线策略）', pine_saved: '已保存脚本',
    pine_save_empty: '请先输入脚本名称', pine_my_scripts: '我的脚本', pine_delete_script: '删除脚本',
    pine_running: '运行中…', pine_degraded: '已降级运行', pine_engine_badge: 'PineTS', pine_collapse: '收起 Pine 编辑器',
    pine_engine_pending: 'PineTS 运行中…', pine_engine_degraded: '本地降级解释器',
    pine_engine_error: 'PineTS 执行失败', pine_engine_strategy_mode: '策略回测 · TradingView 语义撮合',
    pine_engine_signal_mode: '信号配对回测',
    pine_engine_signal_mode_tip: '模板无 strategy.entry/exit 时按信号标记配对回测',
    pine_engine_indicator_mode: '指标计算 · 原生 Pine 序列语义',
    pine_no_strategy_script: '指标脚本 · 无策略回测',
    pine_save_kbd_save: '保存', pine_save_kbd_cancel: '取消',
    wl_title: '自选与标的详情', obj_title: '画线图层管理',
    wl_symbol: '标的', wl_last: '最新', wl_chg: '涨跌%',
    o: '开', h: '高', l: '低', c: '收',
    style_candle: '蜡烛图', style_hollow: '空心蜡烛', style_line: '折线图', style_area: '面积图',
    modal_sym_title: '标的', modal_cmp_title: '叠加对比标的', modal_ind_title: '技术指标库 (30)',
    search_sym_ph: '搜索任意美股 / A股 / 港股 / 商品 / 指数', search_ind_ph: '搜索指标名称或缩写 (如 SuperTrend / RSI / 布林)',
    cat_all: '全部 (31)', cat_trend: '趋势 (14)', cat_mom: '动量 (10)', cat_volat: '波动率 (3)', cat_vol: '成交量 (4)', cat_extra: '图层与脚本',
    cmp_scale_label: '叠加坐标系', cmp_added: '已叠加', cmp_add: '+ 叠加',
    scale_pct_same: '同 % 坐标', scale_left_axis: '左独立轴', scale_new_pane: '新窗格',
    scale_badge_pct: '同%', scale_badge_left: '左轴', scale_badge_pane: '副窗',
    overlay_main_tag: '主图', overlay_sub_tag: '副图',
    tab_inputs: '参数输入', tab_style: '样式颜色',
    btn_reset: '恢复默认', btn_cancel: '取消', btn_ok: '确定',
    param_length: '周期', param_source: '数据源', param_mult: '倍数', param_pct: '偏移 %',
    param_fast: '快线周期', param_slow: '慢线周期', param_signal: '信号周期',
    param_upper: '超买线', param_lower: '超卖线', param_k: 'K 周期', param_d: 'D 平滑',
    param_ma_len: '均线周期', param_step: '加速因子', param_max: '最大加速',
    param_tenkan: '转换线', param_kijun: '基准线', param_senkou: '先行带 B',
    param_color: '线条颜色', param_width: '线条粗细', param_dash: '虚线样式', param_solid: '实线', param_dashed: '虚线',
    tool_cursor: '十字光标 / 选择 (Esc)', tool_tl: '趋势线', tool_ray: '射线',
    tool_hl: '水平支撑 / 阻力线', tool_ch: '平行通道', tool_rect: '矩形区间',
    tool_fib: '斐波那契回撤', tool_range: '价格测距', tool_long: '多头仓位 (Long)',
    tool_short: '空头仓位 (Short)', tool_text: '文字标注',
    tool_magnet: '磁吸模式 (OHLC)', tool_vis: '隐藏 / 显示画线',
    tool_clear_ai: '清除 AI 画线', tool_clear_all: '清空全部画线',
    hud_click_one: '点击主图放置', hud_click_start: '点击确定起点', hud_click_end: '点击确定终点',
    hud_del: '删除', hud_cancel: '取消', text_ph: '输入标注文字',
    det_w52_low: '52W 低', det_w52_high: '高',
    det_mktcap: '总市值', det_pe: 'P/E TTM', det_pb: 'P/B', det_roe: 'ROE',
    det_gm: '毛利率', det_rev: '营收同比', det_div: '股息率', det_beta: 'Beta',
    det_events: '近期事件与公告', ev_earn: '财报', ev_news: '快讯', ev_rep: '研报', ev_ann: '公告',
    obj_ai: 'AI 画线图层', obj_user: '手绘画线图层',
    obj_empty_ai: '暂无 AI 画线', obj_empty_user: '从左侧工具栏选择工具绘制',
    pine_ready: '就绪 · 修改代码后点击添加到图表即可实时生效',
    pine_loaded: '已加载模板 · 点击「添加到图表」叠加至主图或副窗',
    pine_compiled: '已叠加到图表', pine_updated: '已更新图表脚本', pine_removed: '已移除脚本',
    pine_scripts_cnt: '个 Pine 脚本生效中',
    pine_no_strat: '选择策略模板后点击「添加到图表」运行回测',
    strat_net: '策略净收益', strat_win: '胜率', strat_pf: '盈亏比', strat_dd: '最大回撤', strat_cnt: '成交笔数',
    strat_trades: '最近信号明细', strat_dir: '方向', strat_time: '区间', strat_entry: '开仓价', strat_exit: '平仓价', strat_pnl: '单笔收益',
    long_lbl: '多', short_lbl: '空', rr_lbl: '盈亏比', target_lbl: '目标', stop_lbl: '止损', bars_unit: '根',
    act_eye: '隐藏 / 显示', act_settings: '参数设置', act_remove: '移除', act_drag_pane: '上下拖动调整副图顺序',
    act_switch_scale: '点击切换坐标系 (同% / 左轴 / 副窗)',
    layer_markers: '事件锚点', layer_markers_scope: '事件范围', scope_all: '全部', scope_company: '公司', scope_macro: '宏观', ev_irrelevant: '不相关', open_pine_cta: '打开 Pine 编辑器编写脚本',
    tip_snap: '导出 PNG', tip_theme: '浅色 / 深色', tip_fs: '全屏', tip_lang: '切换语言', tip_refresh: '刷新行情 K 线', tip_updated: '更新于',
    loading_bars: '正在加载行情 K 线…', no_bars: '暂无该标的 K 线数据', searching: '搜索中…',
    wl_empty: '暂无自选标的，可点击左上角搜索添加',
  },
  en: {
    compare: 'Compare', indicators: 'Indicators', layer_all: 'All', layer_user: 'User',
    adj_qfq: 'Adj (Fwd)', adj_none: 'Unadj', adj_hfq: 'Adj (Bwd)', adj_na: 'No adj.', act_open_news: 'Open news', param_up: 'Up color', param_down: 'Down color', param_color_main: 'Main color', param_color_signal: 'Signal color',
    scheme_global: 'Green Up', scheme_cn: 'Red Up',
    range_all: 'All', scale_log: 'log₁₀', scale_auto: 'Auto',
    pine_editor: 'Pine Editor', pine_tab_code: 'Pine v5', pine_tab_strat: 'Strategy',
    pine_remove: 'Remove', pine_remove_title: 'Remove script', pine_add_chart: 'Add to Chart',
    pine_error: 'Compile error', pine_empty: 'Enter Pine code first',
    pine_save: 'Save', pine_save_title: 'Save Pine Script', pine_save_name: 'Script Name',
    pine_save_ph: 'Enter a script name', pine_saved: 'Script saved',
    pine_save_empty: 'Enter a script name first', pine_my_scripts: 'My Scripts', pine_delete_script: 'Delete script',
    pine_running: 'Running…', pine_degraded: 'Degraded mode', pine_engine_badge: 'PineTS', pine_collapse: 'Collapse Pine editor',
    pine_engine_pending: 'PineTS running…', pine_engine_degraded: 'Local fallback interpreter',
    pine_engine_error: 'PineTS execution failed', pine_engine_strategy_mode: 'Strategy backtest · TradingView-style broker',
    pine_engine_signal_mode: 'Signal-pair backtest',
    pine_engine_signal_mode_tip: 'Backtested from signal markers when the template has no strategy.entry/exit',
    pine_engine_indicator_mode: 'Indicator · Native Pine series semantics',
    pine_no_strategy_script: 'Indicator script · no strategy backtest',
    pine_save_kbd_save: 'Save', pine_save_kbd_cancel: 'Cancel',
    wl_title: 'Watchlist & Details', obj_title: 'Object Tree',
    wl_symbol: 'Symbol', wl_last: 'Last', wl_chg: 'Chg%',
    o: 'O', h: 'H', l: 'L', c: 'C',
    style_candle: 'Candles', style_hollow: 'Hollow Candles', style_line: 'Line', style_area: 'Area',
    modal_sym_title: 'Symbol', modal_cmp_title: 'Compare or Add Symbol', modal_ind_title: 'Indicators Library (30)',
    search_sym_ph: 'Search US / A-Share / HK / Futures / Index', search_ind_ph: 'Search indicator (e.g. SuperTrend, RSI, Ichimoku)',
    cat_all: 'All (31)', cat_trend: 'Trend (14)', cat_mom: 'Momentum (10)', cat_volat: 'Volatility (3)', cat_vol: 'Volume (4)', cat_extra: 'Layers & Pine',
    cmp_scale_label: 'Scale Mode', cmp_added: 'Added', cmp_add: '+ Add',
    scale_pct_same: 'Same % Scale', scale_left_axis: 'Left Scale', scale_new_pane: 'New Pane',
    scale_badge_pct: '%', scale_badge_left: 'Left', scale_badge_pane: 'Pane',
    overlay_main_tag: 'Overlay', overlay_sub_tag: 'Sub-pane',
    tab_inputs: 'Inputs', tab_style: 'Style',
    btn_reset: 'Reset', btn_cancel: 'Cancel', btn_ok: 'Apply',
    param_length: 'Length', param_source: 'Source', param_mult: 'Multiplier', param_pct: 'Offset %',
    param_fast: 'Fast Length', param_slow: 'Slow Length', param_signal: 'Signal',
    param_upper: 'Overbought', param_lower: 'Oversold', param_k: 'K Length', param_d: 'D Smooth',
    param_ma_len: 'MA Length', param_step: 'Step', param_max: 'Max Step',
    param_tenkan: 'Conversion', param_kijun: 'Base', param_senkou: 'Leading Span B',
    param_color: 'Color', param_width: 'Line Width', param_dash: 'Line Style', param_solid: 'Solid', param_dashed: 'Dashed',
    tool_cursor: 'Crosshair / Select (Esc)', tool_tl: 'Trend Line', tool_ray: 'Ray',
    tool_hl: 'Horizontal Line', tool_ch: 'Parallel Channel', tool_rect: 'Rectangle',
    tool_fib: 'Fib Retracement', tool_range: 'Price Range', tool_long: 'Long Position',
    tool_short: 'Short Position', tool_text: 'Text Note',
    tool_magnet: 'Magnet Mode (OHLC)', tool_vis: 'Hide / Show Drawings',
    tool_clear_ai: 'Clear AI Drawings', tool_clear_all: 'Clear All Drawings',
    hud_click_one: 'Click chart to place', hud_click_start: 'Click first point', hud_click_end: 'Click second point',
    hud_del: 'Delete', hud_cancel: 'Cancel', text_ph: 'Annotation text',
    det_w52_low: '52W Low', det_w52_high: 'High',
    det_mktcap: 'Mkt Cap', det_pe: 'P/E TTM', det_pb: 'P/B', det_roe: 'ROE',
    det_gm: 'Gross Margin', det_rev: 'Rev YoY', det_div: 'Div Yield', det_beta: 'Beta',
    det_events: 'Events & Filings', ev_earn: 'Earnings', ev_news: 'News', ev_rep: 'Research', ev_ann: 'Filing',
    obj_ai: 'AI Drawings', obj_user: 'User Drawings',
    obj_empty_ai: 'No AI drawings', obj_empty_user: 'Pick a tool on the left rail',
    pine_ready: 'Ready · Edit script and click Add to Chart to execute live',
    pine_loaded: 'Template loaded · Click Add to Chart to overlay',
    pine_compiled: 'Added to chart', pine_updated: 'Updated on chart', pine_removed: 'Script removed',
    pine_scripts_cnt: 'Pine scripts active',
    pine_no_strat: 'Choose a strategy template and click Add to Chart to run a backtest',
    strat_net: 'Net Profit', strat_win: 'Win Rate', strat_pf: 'Profit Factor', strat_dd: 'Max Drawdown', strat_cnt: 'Trades',
    strat_trades: 'Recent Trades', strat_dir: 'Side', strat_time: 'Period', strat_entry: 'Entry', strat_exit: 'Exit', strat_pnl: 'Return',
    long_lbl: 'Long', short_lbl: 'Short', rr_lbl: 'R:R', target_lbl: 'Target', stop_lbl: 'Stop', bars_unit: 'bars',
    act_eye: 'Toggle Visibility', act_settings: 'Settings', act_remove: 'Remove', act_drag_pane: 'Drag to reorder sub-pane',
    act_switch_scale: 'Cycle Scale Mode (Same % / Left / Pane)',
    layer_markers: 'Event Markers', layer_markers_scope: 'Marker Scope', scope_all: 'All', scope_company: 'Company', scope_macro: 'Macro', ev_irrelevant: 'Not relevant', open_pine_cta: 'Open Pine Editor',
    tip_snap: 'Export PNG', tip_theme: 'Light / Dark', tip_fs: 'Fullscreen', tip_lang: 'Switch Language', tip_refresh: 'Refresh K-line', tip_updated: 'Updated',
    loading_bars: 'Loading OHLCV bars…', no_bars: 'No K-line data available', searching: 'Searching…',
    wl_empty: 'No watchlist symbols yet',
  },
}

export const EVENT_TYPES_I18N = {
  zh: {
    earnings: '财报', guidance: '指引', ma: '并购', regulation: '监管', sanctions: '制裁', tariffs: '关税',
    geopolitics: '地缘', macro: '宏观数据', central_bank: '央行', product: '产品', management: '人事',
    legal: '法律', rating: '评级', capital: '融资/回购', partnership: '合作/订单', accident: '事故', other: '其他',
  },
  en: {
    earnings: 'Earnings', guidance: 'Guidance', ma: 'M&A', regulation: 'Regulation', sanctions: 'Sanctions', tariffs: 'Tariffs',
    geopolitics: 'Geopolitics', macro: 'Macro data', central_bank: 'Central bank', product: 'Product', management: 'Management',
    legal: 'Legal', rating: 'Rating', capital: 'Capital/IR', partnership: 'Partnership', accident: 'Accident', other: 'Other',
  },
}

export const DRAWING_TOOLS = [
  { kind: null, i18n: 'tool_cursor', svg: '<svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M9 2.5v13M2.5 9h13" stroke-dasharray="2.5 2"/><circle cx="9" cy="9" r="1.4" fill="currentColor" stroke="none"/></svg>' },
  { kind: 'trend-line', i18n: 'tool_tl', svg: '<svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="3" y1="14" x2="15" y2="4"/><circle cx="3.5" cy="13.5" r="1.5" fill="var(--tv-panel)"/><circle cx="14.5" cy="4.5" r="1.5" fill="var(--tv-panel)"/></svg>' },
  { kind: 'ray', i18n: 'tool_ray', svg: '<svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="3" y1="14.5" x2="15.5" y2="3.5"/><circle cx="3.5" cy="14" r="1.5" fill="var(--tv-panel)"/><polyline points="11.5,3.5 15.5,3.5 15,7.5"/></svg>' },
  { kind: 'horizontal-line', i18n: 'tool_hl', svg: '<svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="2" y1="9" x2="16" y2="9"/><circle cx="9" cy="9" r="1.6" fill="var(--tv-panel)"/></svg>' },
  { kind: 'parallel-channel', i18n: 'tool_ch', svg: '<svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="2.5" y1="10.5" x2="13.5" y2="3.5"/><line x1="4.5" y1="14.5" x2="15.5" y2="7.5"/><line x1="3.5" y1="12.5" x2="14.5" y2="5.5" stroke-dasharray="2 2" opacity="0.5"/></svg>' },
  { kind: 'rectangle', i18n: 'tool_rect', svg: '<svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><rect x="3" y="4.5" width="12" height="9" rx="1" fill="currentColor" fill-opacity="0.1"/></svg>' },
  { kind: 'fib-retracement', i18n: 'tool_fib', svg: '<svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><line x1="2.5" y1="3.5" x2="15.5" y2="3.5"/><line x1="2.5" y1="7.2" x2="15.5" y2="7.2" stroke-dasharray="2 1.8"/><line x1="2.5" y1="10.8" x2="15.5" y2="10.8" stroke-dasharray="2 1.8"/><line x1="2.5" y1="14.5" x2="15.5" y2="14.5"/></svg>' },
  { kind: 'price-range', i18n: 'tool_range', svg: '<svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="9" y1="3" x2="9" y2="15"/><polyline points="6.2,5.8 9,3 11.8,5.8"/><polyline points="6.2,12.2 9,15 11.8,12.2"/></svg>' },
  { kind: 'long-position', i18n: 'tool_long', svg: '<svg viewBox="0 0 18 18" width="16" height="16" fill="none"><rect x="3" y="3" width="12" height="6.5" rx="0.8" fill="#089981" fill-opacity="0.2" stroke="#089981" stroke-width="1.3"/><rect x="3" y="9.5" width="12" height="5.5" rx="0.8" fill="#f23645" fill-opacity="0.2" stroke="#f23645" stroke-width="1.3"/><line x1="2.5" y1="9.5" x2="15.5" y2="9.5" stroke="currentColor" stroke-width="1.2"/></svg>' },
  { kind: 'short-position', i18n: 'tool_short', svg: '<svg viewBox="0 0 18 18" width="16" height="16" fill="none"><rect x="3" y="3" width="12" height="5.5" rx="0.8" fill="#f23645" fill-opacity="0.2" stroke="#f23645" stroke-width="1.3"/><rect x="3" y="8.5" width="12" height="6.5" rx="0.8" fill="#089981" fill-opacity="0.2" stroke="#089981" stroke-width="1.3"/><line x1="2.5" y1="8.5" x2="15.5" y2="8.5" stroke="currentColor" stroke-width="1.2"/></svg>' },
  { kind: 'text', i18n: 'tool_text', svg: '<svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4 4.5h10M9 4.5v9.5M6.5 14h5"/></svg>' },
]

export const CHART_STYLES = [
  { id: 'candle', i18n: 'style_candle', svg: '<svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5.5 3v2.5m0 6.5V15"/><rect x="3.8" y="5.5" width="3.4" height="6.5" rx="0.5" fill="currentColor"/><path d="M12.5 2.5V5m0 6v4.5"/><rect x="10.8" y="5" width="3.4" height="6" rx="0.5"/></svg>' },
  { id: 'hollow', i18n: 'style_hollow', svg: '<svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5.5 3v2.5m0 6.5V15"/><rect x="3.8" y="5.5" width="3.4" height="6.5" rx="0.5"/><path d="M12.5 2.5V5m0 6v4.5"/><rect x="10.8" y="5" width="3.4" height="6" rx="0.5"/></svg>' },
  { id: 'line', i18n: 'style_line', svg: '<svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="2.5,13 6.5,8.5 10,10.5 15.5,4.5"/></svg>' },
  { id: 'area', i18n: 'style_area', svg: '<svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 13L6.5 8.5 10 10.5 15.5 4.5V15H2.5z" fill="currentColor" fill-opacity="0.16" stroke="none"/><polyline points="2.5,13 6.5,8.5 10,10.5 15.5,4.5"/></svg>' },
]

export const COMPARE_PALETTE = ['#f59e0b', '#ec4899', '#06b6d4', '#10b981', '#8b5cf6']
export const SWATCH_COLORS = ['#2962ff', '#f59e0b', '#6d28d9', '#089981', '#f23645', '#06b6d4', '#ec4899', '#787b86']
export const HUD_COLORS = ['#2962ff', '#6d28d9', '#089981', '#f23645', '#f59e0b']

// ---------------------------------------------------------------------------
// 30 Curated Pure-OHLCV TradingView Indicators
// ---------------------------------------------------------------------------
export const INDICATOR_CATALOG = [
  { type: 'ma', cat: 'trend', pane: 'main', name: { zh: 'SMA 简单移动平均线', en: 'SMA · Simple Moving Average' }, desc: { zh: '经典趋势均线，可自定义周期与数据源', en: 'Classic trend average with custom length & source' }, defaults: { params: { length: 20, source: 'close' }, style: { color: '#2962ff', width: 1.4, dash: false } } },
  { type: 'ma120', cat: 'trend', pane: 'main', name: { zh: 'MA120 半年线', en: 'MA120 · Half-Year MA' }, desc: { zh: '120 周期均线（半年线），需要至少 120 根历史K线', en: '120-period moving average (requires >=120 bars)' }, defaults: { params: { length: 120, source: 'close' }, style: { color: '#0ea5e9', width: 1.4, dash: false } } },
  { type: 'ma250', cat: 'trend', pane: 'main', name: { zh: 'MA250 年线', en: 'MA250 · Yearly MA' }, desc: { zh: '250 周期均线（年线），需要至少 250 根历史K线', en: '250-period moving average (requires >=250 bars)' }, defaults: { params: { length: 250, source: 'close' }, style: { color: '#ec4899', width: 1.5, dash: false } } },
  { type: 'ema', cat: 'trend', pane: 'main', name: { zh: 'EMA 指数移动平均线', en: 'EMA · Exponential Moving Average' }, desc: { zh: '对最新价格更敏感的趋势均线', en: 'Faster response to recent price changes' }, defaults: { params: { length: 21, source: 'close' }, style: { color: '#14b8a6', width: 1.4, dash: false } } },
  { type: 'wma', cat: 'trend', pane: 'main', name: { zh: 'WMA 加权移动平均线', en: 'WMA · Weighted Moving Average' }, desc: { zh: '线性递增权重均线', en: 'Linearly weighted moving average' }, defaults: { params: { length: 20, source: 'close' }, style: { color: '#0ea5e9', width: 1.3, dash: false } } },
  { type: 'hma', cat: 'trend', pane: 'main', name: { zh: 'HMA 赫尔移动平均线', en: 'HMA · Hull Moving Average' }, desc: { zh: '低滞后平滑趋势线，转折捕捉极快', en: 'Ultra-low lag smooth trend line' }, defaults: { params: { length: 21, source: 'close' }, style: { color: '#ec4899', width: 1.5, dash: false } } },
  { type: 'vwma', cat: 'trend', pane: 'main', name: { zh: 'VWMA 成交量加权均线', en: 'VWMA · Volume Weighted MA' }, desc: { zh: '按成交量加权的趋势均线', en: 'Moving average weighted by bar volume' }, defaults: { params: { length: 20 }, style: { color: '#f59e0b', width: 1.4, dash: false } } },
  { type: 'dema', cat: 'trend', pane: 'main', name: { zh: 'DEMA 双重指数均线', en: 'DEMA · Double Exponential MA' }, desc: { zh: '消除单重 EMA 滞后性的快响应均线', en: 'Reduced-lag double smoothed EMA' }, defaults: { params: { length: 20, source: 'close' }, style: { color: '#8b5cf6', width: 1.4, dash: false } } },
  { type: 'supertrend', cat: 'trend', pane: 'main', name: { zh: 'SuperTrend 超级趋势', en: 'SuperTrend (ATR Trend Stop)' }, desc: { zh: 'TradingView 最受欢迎的多空翻转趋势跟踪线', en: 'ATR-based adaptive trend direction & trailing stop' }, defaults: { params: { length: 10, mult: 3 }, style: { color: '#089981', width: 1.6, dash: false } } },
  { type: 'sar', cat: 'trend', pane: 'main', name: { zh: 'Parabolic SAR 抛物线转向', en: 'Parabolic SAR' }, desc: { zh: '点状趋势止损与反转追踪指标', en: 'Stop-and-reverse parabolic dot tracker' }, defaults: { params: { step: 0.02, maxStep: 0.2 }, style: { color: '#2962ff', width: 1.5, dash: false } } },
  { type: 'ichimoku', cat: 'trend', pane: 'main', name: { zh: 'Ichimoku 一目均衡表 (云图)', en: 'Ichimoku Cloud' }, desc: { zh: '转换线 / 基准线 / 先行云带综合趋势体系', en: 'Tenkan, Kijun & Senkou A/B cloud' }, defaults: { params: { tenkan: 9, kijun: 26, senkouB: 52 }, style: { color: '#089981', width: 1.2, dash: false } } },
  { type: 'boll', cat: 'trend', pane: 'main', name: { zh: 'BOLL 布林带', en: 'Bollinger Bands (BB)' }, desc: { zh: '均值与标准差波动通道', en: 'SMA basis with ±StdDev bands' }, defaults: { params: { length: 20, mult: 2, source: 'close' }, style: { color: '#0284c7', width: 1.2, dash: false } } },
  { type: 'kc', cat: 'trend', pane: 'main', name: { zh: 'KC 肯特纳通道', en: 'Keltner Channels (KC)' }, desc: { zh: 'EMA + ATR 波动通道，常与布林带配合看挤压', en: 'EMA basis with ±ATR envelope' }, defaults: { params: { length: 20, mult: 2 }, style: { color: '#7c3aed', width: 1.2, dash: false } } },
  { type: 'dc', cat: 'trend', pane: 'main', name: { zh: 'DC 唐奇安通道', en: 'Donchian Channels (DC)' }, desc: { zh: '海龟交易法经典 N 周期高低突破通道', en: 'N-period high/low breakout channel' }, defaults: { params: { length: 20 }, style: { color: '#06b6d4', width: 1.2, dash: false } } },
  { type: 'vwap', cat: 'trend', pane: 'main', name: { zh: 'VWAP 成交量加权均价', en: 'VWAP · Volume Weighted Avg Price' }, desc: { zh: '机构执行与日内成本基准线', en: 'Institutional volume-weighted cost benchmark' }, defaults: { params: {}, style: { color: '#ec4899', width: 1.5, dash: true } } },
  { type: 'env', cat: 'trend', pane: 'main', name: { zh: 'Envelope 均线包络线', en: 'Moving Average Envelope' }, desc: { zh: '均线上下固定百分比轨道', en: 'Fixed percentage bands around SMA' }, defaults: { params: { length: 20, pct: 3 }, style: { color: '#f59e0b', width: 1.2, dash: true } } },
  {
    type: 'news_flow', cat: 'mom', pane: 'sub',
    name: { zh: 'NEWS 新闻情绪流', en: 'NEWS · News Sentiment Flow' },
    desc: { zh: '融合资产归因、信源权重、物理半衰期与强反向逆转的新闻情绪指标（支持副图与主图背景色带）', en: 'Asset-aware news sentiment flow with physical decay, reversal reset & split-regime highlighting' },
    defaults: {
      params: {
        showSub: true,
        showMainBand: false,
        showMainBg: true,
        layerArea: true,
        layerLine: false,
        layerNarrative: true,
        layerImpulse: false,
        layerDots: true,
        layerDotStroke: false,
        layerRevLabel: true,
        reversalReset: true,
        smoothCurve: true,
        horizonScale: 1.0,
        priceConfirm: false,
      },
      style: { color: '#089981', width: 1.8, dash: false },
    },
  },
  { type: 'macd', cat: 'mom', pane: 'sub', name: { zh: 'MACD 指数平滑异同移动平均线', en: 'MACD (12, 26, 9)' }, desc: { zh: '4 态强弱动量柱 + DIF/DEA 交叉', en: '4-state momentum histogram + DIF/DEA' }, defaults: { params: { fast: 12, slow: 26, signal: 9, source: 'close' }, style: { color: '#2962ff', width: 1.25, dash: false } } },
  { type: 'rsi', cat: 'mom', pane: 'sub', name: { zh: 'RSI 相对强弱指标', en: 'RSI · Relative Strength Index' }, desc: { zh: '经典超买超卖动量摆荡指标', en: 'Overbought / oversold momentum oscillator' }, defaults: { params: { length: 14, upper: 70, lower: 30, source: 'close' }, style: { color: '#6d28d9', width: 1.4, dash: false } } },
  { type: 'stoch', cat: 'mom', pane: 'sub', name: { zh: 'Stochastic 随机震荡指标', en: 'Stochastic Oscillator (%K / %D)' }, desc: { zh: '追踪收盘价在周期高低区间中的位置', en: 'Close position within N-period high-low range' }, defaults: { params: { kLen: 14, dSmooth: 3 }, style: { color: '#2962ff', width: 1.25, dash: false } } },
  { type: 'stochrsi', cat: 'mom', pane: 'sub', name: { zh: 'Stoch RSI 随机相对强弱', en: 'Stochastic RSI' }, desc: { zh: '对 RSI 再做随机化，短线拐点更灵敏', en: 'Stochastic formula applied to RSI' }, defaults: { params: { length: 14, dSmooth: 3 }, style: { color: '#2962ff', width: 1.25, dash: false } } },
  { type: 'kdj', cat: 'mom', pane: 'sub', name: { zh: 'KDJ 随机指标', en: 'KDJ Indicator (9, 3, 3)' }, desc: { zh: 'A 股与波段交易高频三线指标', en: 'K, D, J three-line momentum indicator' }, defaults: { params: { kLen: 9, dSmooth: 3 }, style: { color: '#2962ff', width: 1.2, dash: false } } },
  { type: 'cci', cat: 'mom', pane: 'sub', name: { zh: 'CCI 顺势指标', en: 'CCI · Commodity Channel Index' }, desc: { zh: '衡量价格偏离统计均值的程度 (±100)', en: 'Statistical deviation from typical price mean' }, defaults: { params: { length: 20 }, style: { color: '#0284c7', width: 1.3, dash: false } } },
  { type: 'wr', cat: 'mom', pane: 'sub', name: { zh: 'Williams %R 威廉指标', en: 'Williams %R (-20 / -80)' }, desc: { zh: '反向超买超卖波段指标', en: 'Inverted overbought/oversold momentum gauge' }, defaults: { params: { length: 14 }, style: { color: '#089981', width: 1.3, dash: false } } },
  { type: 'roc', cat: 'mom', pane: 'sub', name: { zh: 'ROC 价格变动率', en: 'ROC · Rate of Change (%)' }, desc: { zh: 'N 周期涨跌幅速度指标', en: 'Percentage rate of change over N bars' }, defaults: { params: { length: 12, source: 'close' }, style: { color: '#2962ff', width: 1.3, dash: false } } },
  { type: 'mom', cat: 'mom', pane: 'sub', name: { zh: 'MOM 动量指标', en: 'Momentum (MOM)' }, desc: { zh: '当前价与 N 周期前价格差值', en: 'Net price change over N periods' }, defaults: { params: { length: 10, source: 'close' }, style: { color: '#f59e0b', width: 1.3, dash: false } } },
  { type: 'atr', cat: 'volat', pane: 'sub', name: { zh: 'ATR 真实波幅均值', en: 'ATR · Average True Range' }, desc: { zh: '衡量市场波动率与止损距离的标准尺', en: 'Volatility measure for stops & sizing' }, defaults: { params: { length: 14 }, style: { color: '#f23645', width: 1.4, dash: false } } },
  { type: 'adx', cat: 'volat', pane: 'sub', name: { zh: 'ADX / DMI 平均趋向指数', en: 'ADX & DI (+DI / -DI)' }, desc: { zh: '判断趋势强弱 (>25 为强趋势) 与多空方向', en: 'Trend strength & directional movement' }, defaults: { params: { length: 14 }, style: { color: '#ec4899', width: 1.4, dash: false } } },
  { type: 'bbw', cat: 'volat', pane: 'sub', name: { zh: 'BBW 布林带宽度', en: 'Bollinger Bands Width (BBW)' }, desc: { zh: '捕捉低波动挤压后的变盘窗口', en: 'Detects volatility squeezes before breakouts' }, defaults: { params: { length: 20, mult: 2 }, style: { color: '#0ea5e9', width: 1.3, dash: false } } },
  { type: 'vol', cat: 'vol', pane: 'sub', name: { zh: 'VOL 成交量与均量线', en: 'Volume + Volume MA' }, desc: { zh: '基础量价柱图与均量线', en: 'Volume histogram with moving average' }, defaults: { params: { maLen: 20 }, style: { color: '#f59e0b', width: 1.2, dash: false } } },
  { type: 'obv', cat: 'vol', pane: 'sub', name: { zh: 'OBV 能量潮指标', en: 'OBV · On-Balance Volume' }, desc: { zh: '累积量能流向，辅助识别量价背离', en: 'Cumulative volume flow for divergence' }, defaults: { params: { maLen: 20 }, style: { color: '#2962ff', width: 1.35, dash: false } } },
  { type: 'mfi', cat: 'vol', pane: 'sub', name: { zh: 'MFI 资金流量指标', en: 'MFI · Money Flow Index' }, desc: { zh: '带成交量权重的 RSI (20/80 区间)', en: 'Volume-weighted RSI (20/80 bands)' }, defaults: { params: { length: 14 }, style: { color: '#6d28d9', width: 1.4, dash: false } } },
  { type: 'cmf', cat: 'vol', pane: 'sub', name: { zh: 'CMF 蔡金资金流', en: 'CMF · Chaikin Money Flow' }, desc: { zh: '衡量周期内资金净流入/流出强度', en: 'Buying vs selling pressure over N bars' }, defaults: { params: { length: 20 }, style: { color: '#089981', width: 1.4, dash: false } } },
]

// ---------------------------------------------------------------------------
// Top 10 Famous TradingView Pine Script v5 Strategies
// ---------------------------------------------------------------------------
export const PINE_TEMPLATES = [
  {
    id: 'new_blank', tag: { zh: '新建', en: 'New' },
    name: { zh: '新建空白脚本', en: 'New Blank Script' },
    code: '',
  },
  {
    id: 'supertrend_strat', tag: { zh: '趋势', en: 'Trend' },
    name: { zh: 'SuperTrend 超级趋势策略', en: 'SuperTrend Strategy' },
    code: `//@version=5
strategy("SuperTrend Strategy", overlay=true)

atrLen = input.int(10, "ATR Length")
factor = input.float(2.0, "Multiplier")

[st, dir] = ta.supertrend(factor, atrLen)
plot(st, title="SuperTrend", color=#089981, linewidth=1.6)

longCond  = ta.crossover(close, st)
shortCond = ta.crossunder(close, st)

plotshape(longCond,  title="Long", style=shape.triangleup,   location=location.belowbar, color=#089981, text="B")
plotshape(shortCond, title="Exit", style=shape.triangledown, location=location.abovebar, color=#f23645, text="S")`,
  },
  {
    id: 'dual_ema_cross', tag: { zh: '趋势', en: 'Trend' },
    name: { zh: '双 EMA 金叉死叉策略', en: 'Dual EMA Cross Strategy' },
    code: `//@version=5
strategy("Dual EMA Cross", overlay=true)

fastLen = input.int(12, "Fast EMA")
slowLen = input.int(26, "Slow EMA")

emaFast = ta.ema(close, fastLen)
emaSlow = ta.ema(close, slowLen)

plot(emaFast, title="EMA Fast", color=#2962ff, linewidth=1.4)
plot(emaSlow, title="EMA Slow", color=#f59e0b, linewidth=1.5)

longCond  = ta.crossover(emaFast, emaSlow)
shortCond = ta.crossunder(emaFast, emaSlow)

plotshape(longCond,  title="Long", style=shape.triangleup,   location=location.belowbar, color=#089981, text="B")
plotshape(shortCond, title="Exit", style=shape.triangledown, location=location.abovebar, color=#f23645, text="S")`,
  },
  {
    id: 'turtle_donchian', tag: { zh: '突破', en: 'Breakout' },
    name: { zh: '海龟唐奇安通道突破策略', en: 'Turtle Donchian Breakout' },
    code: `//@version=5
strategy("Turtle Donchian", overlay=true)

entryLen = input.int(20, "Entry High Len")
exitLen  = input.int(10, "Exit Low Len")

upper = ta.highest(high[1], entryLen)
lower = ta.lowest(low[1], exitLen)

plot(upper, title="Upper 20", color=#2962ff, linewidth=1.3)
plot(lower, title="Exit 10",  color=#f23645, linewidth=1.2)

longCond  = ta.crossover(close, upper)
shortCond = ta.crossunder(close, lower)

plotshape(longCond,  title="Breakout", style=shape.triangleup,   location=location.belowbar, color=#089981, text="B")
plotshape(shortCond, title="Exit",     style=shape.triangledown, location=location.abovebar, color=#f23645, text="S")`,
  },
  {
    id: 'boll_mean_rev', tag: { zh: '回归', en: 'Mean Rev' },
    name: { zh: '布林带均值回归策略', en: 'Bollinger Mean Reversion' },
    code: `//@version=5
strategy("Bollinger Mean Rev", overlay=true)

len  = input.int(20, "BB Length")
mult = input.float(2.0, "StdDev Mult")

basis = ta.sma(close, len)
dev   = ta.stdev(close, len) * mult
upper = basis + dev
lower = basis - dev

plot(upper, title="Upper", color=#0284c7, linewidth=1.2)
plot(basis, title="Basis", color=#787b86, linewidth=1.0)
plot(lower, title="Lower", color=#0284c7, linewidth=1.2)

longCond  = ta.crossover(close, lower)
shortCond = ta.crossunder(close, upper)

plotshape(longCond,  title="Buy Dip", style=shape.triangleup,   location=location.belowbar, color=#089981, text="B")
plotshape(shortCond, title="Take TP", style=shape.triangledown, location=location.abovebar, color=#f23645, text="S")`,
  },
  {
    id: 'rsi_reversal', tag: { zh: '动量', en: 'Momentum' },
    name: { zh: 'RSI 超买超卖反转策略', en: 'RSI Overbought/Oversold' },
    code: `//@version=5
strategy("RSI Reversal", overlay=false)

len = input.int(14, "RSI Length")
ob  = input.int(70, "Overbought")
os  = input.int(30, "Oversold")

rsiVal = ta.rsi(close, len)

hline(70, title="OB", color=#f23645)
hline(50, title="Mid", color=#787b86)
hline(30, title="OS", color=#089981)
plot(rsiVal, title="RSI", color=#6d28d9, linewidth=1.5)

longCond  = ta.crossover(rsiVal, os)
shortCond = ta.crossunder(rsiVal, ob)

plotshape(longCond,  title="Long", style=shape.triangleup,   location=location.belowbar, color=#089981, text="B")
plotshape(shortCond, title="Exit", style=shape.triangledown, location=location.abovebar, color=#f23645, text="S")`,
  },
  {
    id: 'macd_momentum', tag: { zh: '动量', en: 'Momentum' },
    name: { zh: 'MACD 动量金叉策略', en: 'MACD Momentum Cross' },
    code: `//@version=5
strategy("MACD Momentum", overlay=false)

fastLen = input.int(12, "Fast EMA")
slowLen = input.int(26, "Slow EMA")
sigLen  = input.int(9, "Signal Len")

dif = ta.ema(close, fastLen) - ta.ema(close, slowLen)
dea = ta.ema(dif, sigLen)

hline(0, title="Zero", color=#787b86)
plot(dif, title="DIF", color=#2962ff, linewidth=1.4)
plot(dea, title="DEA", color=#f59e0b, linewidth=1.3)

longCond  = ta.crossover(dif, dea)
shortCond = ta.crossunder(dif, dea)

plotshape(longCond,  title="Long", style=shape.triangleup,   location=location.belowbar, color=#089981, text="B")
plotshape(shortCond, title="Exit", style=shape.triangledown, location=location.abovebar, color=#f23645, text="S")`,
  },
  {
    id: 'squeeze_breakout', tag: { zh: '波动', en: 'Squeeze' },
    name: { zh: 'TTM 波动挤压突破策略', en: 'TTM Squeeze Breakout' },
    code: `//@version=5
strategy("TTM Squeeze Breakout", overlay=true)

len    = input.int(20, "Length")
bbMult = input.float(2.0, "BB Mult")
kcMult = input.float(1.5, "KC Mult")

basis = ta.sma(close, len)
bbUp  = basis + ta.stdev(close, len) * bbMult
kcUp  = ta.ema(close, len) + ta.atr(len) * kcMult
kcDn  = ta.ema(close, len) - ta.atr(len) * kcMult

plot(kcUp, title="KC Upper", color=#6d28d9, linewidth=1.2)
plot(basis, title="Basis",   color=#787b86, linewidth=1.0)
plot(kcDn, title="KC Lower", color=#6d28d9, linewidth=1.2)

squeeze   = bbUp < kcUp
longCond  = close > kcUp and close[1] <= kcUp[1]
shortCond = ta.crossunder(close, basis)

plotshape(longCond,  title="Break", style=shape.triangleup,   location=location.belowbar, color=#089981, text="B")
plotshape(shortCond, title="Exit",  style=shape.triangledown, location=location.abovebar, color=#f23645, text="S")`,
  },
  {
    id: 'trend_pullback_rsi', tag: { zh: '复合', en: 'Hybrid' },
    name: { zh: '均线趋势 + RSI 回踩低吸', en: 'Trend Pullback + RSI Dip' },
    code: `//@version=5
strategy("Trend Pullback RSI", overlay=true)

trendLen = input.int(50, "Trend EMA")
rsiLen   = input.int(7,  "Fast RSI")

emaTrend = ta.ema(close, trendLen)
rsiFast  = ta.rsi(close, rsiLen)

plot(emaTrend, title="EMA 50", color=#f59e0b, linewidth=1.5)

longCond  = close > emaTrend and ta.crossover(rsiFast, 38)
shortCond = ta.crossunder(rsiFast, 72) or ta.crossunder(close, emaTrend)

plotshape(longCond,  title="Dip Buy", style=shape.triangleup,   location=location.belowbar, color=#089981, text="B")
plotshape(shortCond, title="Exit",    style=shape.triangledown, location=location.abovebar, color=#f23645, text="S")`,
  },
  {
    id: 'triple_ema_ribbon', tag: { zh: '趋势', en: 'Trend' },
    name: { zh: '三重 EMA 丝带多头策略', en: 'Triple EMA Ribbon Strategy' },
    code: `//@version=5
strategy("Triple EMA Ribbon", overlay=true)

fastLen = input.int(9,  "Fast EMA")
midLen  = input.int(21, "Mid EMA")
slowLen = input.int(55, "Slow EMA")

eFast = ta.ema(close, fastLen)
eMid  = ta.ema(close, midLen)
eSlow = ta.ema(close, slowLen)

plot(eFast, title="EMA 9",  color=#0ea5e9, linewidth=1.3)
plot(eMid,  title="EMA 21", color=#f59e0b, linewidth=1.4)
plot(eSlow, title="EMA 55", color=#6d28d9, linewidth=1.5)

longCond  = ta.crossover(eFast, eMid) and eMid > eSlow
shortCond = ta.crossunder(eFast, eMid)

plotshape(longCond,  title="Long", style=shape.triangleup,   location=location.belowbar, color=#089981, text="B")
plotshape(shortCond, title="Exit", style=shape.triangledown, location=location.abovebar, color=#f23645, text="S")`,
  },
  {
    id: 'vwap_breakout', tag: { zh: '量价', en: 'Volume' },
    name: { zh: 'VWAP 机构成本突破策略', en: 'VWAP Institutional Breakout' },
    code: `//@version=5
strategy("VWAP Breakout", overlay=true)

len    = input.int(20, "Rolling VWAP Len")
volLen = input.int(20, "Vol MA Len")

vw     = ta.vwma(close, len)
volAvg = ta.sma(volume, volLen)

plot(vw, title="Rolling VWAP", color=#ec4899, linewidth=1.6)

longCond  = ta.crossover(close, vw) and volume > volAvg * 0.85
shortCond = ta.crossunder(close, vw)

plotshape(longCond,  title="Long", style=shape.triangleup,   location=location.belowbar, color=#089981, text="B")
plotshape(shortCond, title="Exit", style=shape.triangledown, location=location.abovebar, color=#f23645, text="S")`,
  },
]

// ---------------------------------------------------------------------------
// Math Primitives
// ---------------------------------------------------------------------------
function extractSource(bars, src = 'close') {
  return bars.map((b) => (src === 'open' ? b.open : src === 'high' ? b.high : src === 'low' ? b.low
    : src === 'hl2' ? (b.high + b.low) / 2 : src === 'hlc3' ? (b.high + b.low + b.close) / 3
      : src === 'ohlc4' ? (b.open + b.high + b.low + b.close) / 4 : b.close))
}

export function calcSMA(arr, len) {
  const n = arr.length, p = Math.max(1, Math.round(len)), out = new Array(n).fill(null)
  let sum = 0, valid = 0
  for (let i = 0; i < n; i++) {
    if (arr[i] != null && Number.isFinite(arr[i])) { sum += arr[i]; valid++ }
    if (i >= p && arr[i - p] != null && Number.isFinite(arr[i - p])) { sum -= arr[i - p]; valid-- }
    if (i >= p - 1 && valid === p) out[i] = sum / p
  }
  return out
}

export function calcEMA(arr, len) {
  const n = arr.length, p = Math.max(1, Math.round(len)), out = new Array(n).fill(null), k = 2 / (p + 1)
  let prev = null, seed = []
  for (let i = 0; i < n; i++) {
    const v = arr[i]; if (v == null || !Number.isFinite(v)) continue
    if (prev === null) { seed.push(v); if (seed.length === p) { prev = seed.reduce((a, b) => a + b, 0) / p; out[i] = prev } }
    else { prev = v * k + prev * (1 - k); out[i] = prev }
  }
  return out
}

export function calcWMA(arr, len) {
  const n = arr.length, p = Math.max(1, Math.round(len)), out = new Array(n).fill(null), denom = (p * (p + 1)) / 2
  for (let i = p - 1; i < n; i++) {
    let s = 0, ok = true
    for (let j = 0; j < p; j++) { const v = arr[i - p + 1 + j]; if (v == null) { ok = false; break } s += v * (j + 1) }
    if (ok) out[i] = s / denom
  }
  return out
}

export function calcHMA(arr, len) {
  const p = Math.max(2, Math.round(len))
  const w1 = calcWMA(arr, Math.max(1, Math.floor(p / 2))), w2 = calcWMA(arr, p)
  const diff = arr.map((_, i) => (w1[i] != null && w2[i] != null) ? 2 * w1[i] - w2[i] : null)
  return calcWMA(diff, Math.max(1, Math.round(Math.sqrt(p))))
}

export function calcVWMA(bars, len) {
  const n = bars.length, p = Math.max(1, Math.round(len)), out = new Array(n).fill(null)
  for (let i = p - 1; i < n; i++) {
    let pv = 0, vv = 0
    for (let j = i - p + 1; j <= i; j++) { const v = Math.max(1, bars[j].volume || 1); pv += bars[j].close * v; vv += v }
    out[i] = pv / vv
  }
  return out
}

export function calcDEMA(arr, len) {
  const e1 = calcEMA(arr, len), e2 = calcEMA(e1, len)
  return arr.map((_, i) => (e1[i] != null && e2[i] != null) ? 2 * e1[i] - e2[i] : null)
}

export function calcStdev(arr, len) {
  const sma = calcSMA(arr, len), n = arr.length, p = Math.max(1, Math.round(len)), out = new Array(n).fill(null)
  for (let i = p - 1; i < n; i++) {
    if (sma[i] == null) continue
    let sq = 0; for (let j = i - p + 1; j <= i; j++) { const d = arr[j] - sma[i]; sq += d * d }
    out[i] = Math.sqrt(sq / p)
  }
  return out
}

export function calcATR(bars, len) {
  const n = bars.length, p = Math.max(1, Math.round(len)), tr = new Array(n).fill(0), out = new Array(n).fill(null)
  for (let i = 0; i < n; i++) {
    const b = bars[i], pc = i > 0 ? bars[i - 1].close : b.open
    tr[i] = Math.max(b.high - b.low, Math.abs(b.high - pc), Math.abs(b.low - pc))
  }
  let avg = 0
  for (let i = 0; i < n; i++) {
    if (i < p) { avg += tr[i]; if (i === p - 1) { avg /= p; out[i] = avg } }
    else { avg = (avg * (p - 1) + tr[i]) / p; out[i] = avg }
  }
  return out
}

export function calcHighest(arr, len) {
  const n = arr.length, p = Math.max(1, Math.round(len)), out = new Array(n).fill(null)
  for (let i = p - 1; i < n; i++) {
    let m = -Infinity
    for (let j = i - p + 1; j <= i; j++) if (arr[j] != null) m = Math.max(m, arr[j])
    out[i] = Number.isFinite(m) ? m : null
  }
  return out
}

export function calcLowest(arr, len) {
  const n = arr.length, p = Math.max(1, Math.round(len)), out = new Array(n).fill(null)
  for (let i = p - 1; i < n; i++) {
    let m = Infinity
    for (let j = i - p + 1; j <= i; j++) if (arr[j] != null) m = Math.min(m, arr[j])
    out[i] = Number.isFinite(m) ? m : null
  }
  return out
}

export function calcRSI(arr, len) {
  const n = arr.length, p = Math.max(2, Math.round(len)), out = new Array(n).fill(null)
  let ag = 0, al = 0
  for (let i = 1; i < n; i++) {
    const d = (arr[i] ?? 0) - (arr[i - 1] ?? 0), g = d > 0 ? d : 0, l = d < 0 ? -d : 0
    if (i <= p) { ag += g; al += l; if (i === p) { ag /= p; al /= p; out[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al) } }
    else { ag = (ag * (p - 1) + g) / p; al = (al * (p - 1) + l) / p; out[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al) }
  }
  return out
}

export function calcVWAP(bars) {
  let pv = 0, vv = 0
  return bars.map((b) => { const v = Math.max(1, b.volume || 1); pv += ((b.high + b.low + b.close) / 3) * v; vv += v; return pv / vv })
}

export function calcSuperTrend(bars, len = 10, mult = 3) {
  const n = bars.length, atr = calcATR(bars, len)
  const up = new Array(n).fill(null), dn = new Array(n).fill(null), line = new Array(n).fill(null), dir = new Array(n).fill(1)
  for (let i = 0; i < n; i++) {
    if (atr[i] == null) continue
    const hl2 = (bars[i].high + bars[i].low) / 2
    let ub = hl2 + mult * atr[i], lb = hl2 - mult * atr[i]
    if (i > 0 && up[i - 1] != null) {
      ub = (ub < up[i - 1] || bars[i - 1].close > up[i - 1]) ? ub : up[i - 1]
      lb = (lb > dn[i - 1] || bars[i - 1].close < dn[i - 1]) ? lb : dn[i - 1]
    }
    up[i] = ub; dn[i] = lb
    let d = i > 0 ? dir[i - 1] : 1
    if (d === -1 && bars[i].close > ub) d = 1
    else if (d === 1 && bars[i].close < lb) d = -1
    dir[i] = d; line[i] = d === 1 ? lb : ub
  }
  return { line, dir }
}

function calcPSAR(bars, step = 0.02, maxStep = 0.2) {
  const n = bars.length, out = new Array(n).fill(null), dir = new Array(n).fill(1)
  if (n < 2) return { line: out, dir }
  let isUp = bars[1].close >= bars[0].close, af = step, ep = isUp ? bars[0].high : bars[0].low, sar = isUp ? bars[0].low : bars[0].high
  out[0] = sar
  for (let i = 1; i < n; i++) {
    sar = sar + af * (ep - sar)
    if (isUp) {
      if (bars[i].low < sar) { isUp = false; sar = ep; ep = bars[i].low; af = step }
      else if (bars[i].high > ep) { ep = bars[i].high; af = Math.min(maxStep, af + step) }
    } else {
      if (bars[i].high > sar) { isUp = true; sar = ep; ep = bars[i].high; af = step }
      else if (bars[i].low < ep) { ep = bars[i].low; af = Math.min(maxStep, af + step) }
    }
    out[i] = sar; dir[i] = isUp ? 1 : -1
  }
  return { line: out, dir }
}

function calcIchimoku(bars, tenkanP = 9, kijunP = 26, senkouBP = 52) {
  const hi = bars.map((b) => b.high), lo = bars.map((b) => b.low)
  const midHL = (p) => { const h = calcHighest(hi, p), l = calcLowest(lo, p); return h.map((v, i) => (v != null && l[i] != null) ? (v + l[i]) / 2 : null) }
  const tenkan = midHL(tenkanP), kijun = midHL(kijunP), spanB = midHL(senkouBP)
  const spanA = tenkan.map((v, i) => (v != null && kijun[i] != null) ? (v + kijun[i]) / 2 : null)
  return { tenkan, kijun, spanA, spanB }
}

function calcStoch(bars, kLen = 14, dSmooth = 3) {
  const hi = calcHighest(bars.map((b) => b.high), kLen), lo = calcLowest(bars.map((b) => b.low), kLen)
  const rawK = bars.map((b, i) => (hi[i] != null && lo[i] != null && hi[i] !== lo[i]) ? ((b.close - lo[i]) / (hi[i] - lo[i])) * 100 : null)
  const K = calcSMA(rawK, 3), D = calcSMA(K, dSmooth)
  return { K, D }
}

function calcKDJ(bars, kLen = 9, dSmooth = 3) {
  const n = bars.length, K = new Array(n).fill(null), D = new Array(n).fill(null), J = new Array(n).fill(null)
  let pk = 50, pd = 50
  const p = Math.max(2, Math.round(kLen)), sm = Math.max(2, Math.round(dSmooth))
  for (let i = p - 1; i < n; i++) {
    let hi = -Infinity, lo = Infinity
    for (let j = i - p + 1; j <= i; j++) { hi = Math.max(hi, bars[j].high); lo = Math.min(lo, bars[j].low) }
    const rsv = hi === lo ? 50 : ((bars[i].close - lo) / (hi - lo)) * 100
    const k = ((sm - 1) * pk + rsv) / sm, d = ((sm - 1) * pd + k) / sm
    K[i] = k; D[i] = d; J[i] = 3 * k - 2 * d; pk = k; pd = d
  }
  return { K, D, J }
}

function calcCCI(bars, len = 20) {
  const tp = bars.map((b) => (b.high + b.low + b.close) / 3), sma = calcSMA(tp, len), p = Math.max(2, Math.round(len))
  return tp.map((v, i) => {
    if (sma[i] == null) return null
    let md = 0; for (let j = i - p + 1; j <= i; j++) md += Math.abs(tp[j] - sma[i])
    md /= p; return md === 0 ? 0 : (v - sma[i]) / (0.015 * md)
  })
}

function calcADX(bars, len = 14) {
  const n = bars.length, p = Math.max(2, Math.round(len))
  const tr = new Array(n).fill(0), pdm = new Array(n).fill(0), mdm = new Array(n).fill(0)
  for (let i = 1; i < n; i++) {
    const up = bars[i].high - bars[i - 1].high, dn = bars[i - 1].low - bars[i].low
    pdm[i] = (up > dn && up > 0) ? up : 0; mdm[i] = (dn > up && dn > 0) ? dn : 0
    tr[i] = Math.max(bars[i].high - bars[i].low, Math.abs(bars[i].high - bars[i - 1].close), Math.abs(bars[i].low - bars[i - 1].close))
  }
  const atr = calcEMA(tr, p), pdi = new Array(n).fill(null), mdi = new Array(n).fill(null), dx = new Array(n).fill(null)
  const ep = calcEMA(pdm, p), em = calcEMA(mdm, p)
  for (let i = 0; i < n; i++) {
    if (!atr[i] || ep[i] == null || em[i] == null) continue
    pdi[i] = (ep[i] / atr[i]) * 100; mdi[i] = (em[i] / atr[i]) * 100
    const sum = pdi[i] + mdi[i]; dx[i] = sum === 0 ? 0 : (Math.abs(pdi[i] - mdi[i]) / sum) * 100
  }
  return { adx: calcEMA(dx, p), pdi, mdi }
}

function calcOBV(bars) {
  const out = [0]
  for (let i = 1; i < bars.length; i++) {
    const v = bars[i].volume || 0
    out.push(out[i - 1] + (bars[i].close > bars[i - 1].close ? v : bars[i].close < bars[i - 1].close ? -v : 0))
  }
  return out
}

function calcMFI(bars, len = 14) {
  const n = bars.length, p = Math.max(2, Math.round(len)), out = new Array(n).fill(null)
  const tp = bars.map((b) => (b.high + b.low + b.close) / 3)
  for (let i = p; i < n; i++) {
    let pos = 0, neg = 0
    for (let j = i - p + 1; j <= i; j++) {
      const mf = tp[j] * (bars[j].volume || 1)
      if (tp[j] >= tp[j - 1]) pos += mf; else neg += mf
    }
    out[i] = neg === 0 ? 100 : 100 - 100 / (1 + pos / neg)
  }
  return out
}

function calcWR(bars, len = 14) {
  const hi = calcHighest(bars.map((b) => b.high), len), lo = calcLowest(bars.map((b) => b.low), len)
  return bars.map((b, i) => (hi[i] != null && lo[i] != null && hi[i] !== lo[i]) ? ((hi[i] - b.close) / (hi[i] - lo[i])) * -100 : null)
}

function calcCMF(bars, len = 20) {
  const n = bars.length, p = Math.max(2, Math.round(len)), out = new Array(n).fill(null)
  for (let i = p - 1; i < n; i++) {
    let mfv = 0, vv = 0
    for (let j = i - p + 1; j <= i; j++) {
      const b = bars[j], v = b.volume || 1, hl = b.high - b.low
      const mfm = hl === 0 ? 0 : ((b.close - b.low) - (b.high - b.close)) / hl
      mfv += mfm * v; vv += v
    }
    out[i] = vv === 0 ? 0 : mfv / vv
  }
  return out
}

function intervalToHours(interval, bars) {
  const iv = String(interval || '').trim().toLowerCase()
  const fixed = { '1m': 1 / 60, '5m': 5 / 60, '15m': 0.25, '30m': 0.5, '60m': 1, '1h': 1, '2h': 2, '4h': 4, '6h': 6, '1d': 24, '1w': 168, '1mo': 720 }
  if (fixed[iv] != null) return fixed[iv]
  if (iv === '1m' || interval === '1M') return interval === '1M' ? 720 : 1 / 60
  if (Array.isArray(bars) && bars.length >= 2) {
    const t0 = Date.parse(String(bars[0].time || '').replace(' ', 'T'))
    const t1 = Date.parse(String(bars[1].time || '').replace(' ', 'T'))
    if (Number.isFinite(t0) && Number.isFinite(t1) && t1 > t0) return Math.max(0.25, (t1 - t0) / 3600000)
  }
  return 24
}

export function calcNewsFlow(bars, markers, params = {}, interval = '1d', timeToBarIdxFn = null) {
  const n = Array.isArray(bars) ? bars.length : 0
  if (!n) return { flowScore: [], narrativeScore: [], impulse: [], strength: [], conflicted: [], splitRegime: [], disagreement: [], reversed: [], activeHorizon: [], markerByBar: [] }
  const horizonScale = Math.max(0.2, Math.min(3.0, Number(params.horizonScale ?? 1.0) || 1.0))
  const reversalReset = params.reversalReset !== false
  const priceConfirm = !!params.priceConfirm
  const barHours = intervalToHours(interval, bars)

  const markerByBar = new Array(n).fill(null)
  if (Array.isArray(markers) && markers.length) {
    const idxByDate = new Map()
    for (let i = 0; i < n; i++) {
      const bt = String(bars[i].time || '').trim()
      if (bt) {
        idxByDate.set(bt, i)
        if (bt.length >= 10 && !idxByDate.has(bt.slice(0, 10))) idxByDate.set(bt.slice(0, 10), i)
      }
    }
    for (const mk of markers) {
      if (!mk) continue
      const mt = String(mk.time || '').trim()
      let bIdx = null
      if (typeof timeToBarIdxFn === 'function') bIdx = timeToBarIdxFn(mt, bars, interval)
      if (bIdx == null) bIdx = idxByDate.has(mt) ? idxByDate.get(mt) : idxByDate.get(mt.slice(0, 10))
      if (bIdx != null && bIdx >= 0 && bIdx < n) {
        if (!markerByBar[bIdx] || (Number(mk.impact_max || 0) > Number(markerByBar[bIdx].impact_max || 0))) {
          markerByBar[bIdx] = mk
        }
      }
    }
  }

  // Optional ATR series for conservative price-confirmation feedback (off by default)
  const atr = priceConfirm ? calcATR(bars, 14) : null

  const flowScore = new Array(n).fill(0)
  const impulse = new Array(n).fill(0)
  const strength = new Array(n).fill(0)
  const conflicted = new Array(n).fill(false)
  const splitRegime = new Array(n).fill(false)
  const disagreement = new Array(n).fill(0)
  const reversed = new Array(n).fill(false)
  const activeHorizon = new Array(n).fill(48 * horizonScale)
  const narrativeScore = new Array(n).fill(0)

  let acc = 0
  let slowEma = 0
  const slowAlpha = 2 / (Math.max(8, Math.round(20 * horizonScale)) + 1)
  let activeHorizonH = 48
  let inSplitRegime = false

  for (let i = 0; i < n; i++) {
    let priceFactor = 1.0
    if (priceConfirm && i > 0 && Math.abs(acc) > 0.15) {
      const prevClose = Number(bars[i - 1].close || 0)
      const curClose = Number(bars[i].close || 0)
      const atrV = (atr && atr[i - 1] > 0) ? atr[i - 1] : Math.max(1e-6, prevClose * 0.015)
      if (prevClose > 0 && curClose > 0) {
        const z = (curClose - prevClose) / Math.max(1e-6, atrV)
        const aligned = z * Math.sign(acc)
        if (aligned > 0.35) priceFactor = Math.min(1.6, 1.0 + aligned * 0.3)
        else if (aligned < -0.25) priceFactor = Math.max(0.6, 1.0 + aligned * 0.35)
      }
    }

    const effHorizonH = Math.max(6, activeHorizonH * horizonScale * priceFactor)
    const decay = Math.exp(-Math.LN2 * (barHours / effHorizonH))
    const prevDecayed = acc * decay

    const mk = markerByBar[i]
    if (mk) {
      const sScore = Number.isFinite(Number(mk.sentiment_score))
        ? Number(mk.sentiment_score)
        : (mk.sentiment === 'bullish' ? 0.55 : (mk.sentiment === 'bearish' ? -0.55 : 0))
      const str = Number.isFinite(Number(mk.strength)) ? Number(mk.strength) : Math.log1p(Math.max(1, Number(mk.impact_max || 2)))
      const dis = Number.isFinite(Number(mk.disagreement)) ? Number(mk.disagreement) : 0
      const isConf = !!mk.conflicted
      const horizH = Math.max(12, Number(mk.horizon_hours || 48))
      const revHint = !!mk.reversal_hint

      impulse[i] = sScore
      strength[i] = str
      conflicted[i] = isConf
      disagreement[i] = dis

      const shock = sScore * (0.75 + str * 0.45)
      if (isConf) {
        inSplitRegime = true
        acc = reversalReset ? (prevDecayed * 0.4 + shock) : (prevDecayed + shock)
        activeHorizonH = Math.min(activeHorizonH, 48)
      } else if (reversalReset && shock !== 0 && prevDecayed !== 0 && (shock * prevDecayed < 0)) {
        let rho = Math.max(0, Math.min(1, Math.abs(shock) / (0.45 * Math.abs(prevDecayed) + 0.32)))
        if (revHint && Math.abs(shock) >= 0.45) rho = 1.0
        acc = prevDecayed * (1 - rho) + shock
        if (Math.abs(shock) >= 0.25) inSplitRegime = false
        if (rho >= 0.72 && (acc * prevDecayed < 0)) {
          reversed[i] = true
          activeHorizonH = horizH
        }
      } else {
        acc = prevDecayed + shock
        if (Math.abs(shock) >= 0.25) {
          inSplitRegime = false
          activeHorizonH = Math.max(activeHorizonH * 0.7, horizH)
        }
      }
    } else {
      acc = prevDecayed
    }

    // Soft-clamp acc so consecutive days preserve dynamic nuance instead of flatlining at +-1.0
    acc = Math.max(-3.0, Math.min(3.0, acc))
    if (Math.abs(acc) < 0.08 && !conflicted[i]) inSplitRegime = false
    splitRegime[i] = inSplitRegime
    activeHorizon[i] = activeHorizonH * horizonScale
    const fs = Math.tanh(acc * 0.58)
    flowScore[i] = fs
    slowEma = i === 0 ? fs : (slowEma + slowAlpha * (fs - slowEma))
    narrativeScore[i] = slowEma
  }

  return { flowScore, narrativeScore, impulse, strength, conflicted, splitRegime, disagreement, reversed, activeHorizon, markerByBar }
}

export function computeIndicatorInstance(inst, bars, extraCtx = null) {
  if (!Array.isArray(bars) || !bars.length) return {}
  const p = inst.params || {}
  if (inst.type === 'news_flow') {
    const ctx = extraCtx || {}
    return calcNewsFlow(bars, ctx.markers || [], p, ctx.interval || '1d', ctx.timeToBarIdx || null)
  }
  const src = extractSource(bars, p.source || 'close')
  switch (inst.type) {
    case 'ma': return { line: calcSMA(src, p.length) }
    case 'ma120': return { line: calcSMA(src, 120) }
    case 'ma250': return { line: calcSMA(src, 250) }
    case 'ema': return { line: calcEMA(src, p.length) }
    case 'wma': return { line: calcWMA(src, p.length) }
    case 'hma': return { line: calcHMA(src, p.length) }
    case 'vwma': return { line: calcVWMA(bars, p.length) }
    case 'dema': return { line: calcDEMA(src, p.length) }
    case 'vwap': return { line: calcVWAP(bars) }
    case 'supertrend': return calcSuperTrend(bars, p.length, p.mult)
    case 'sar': return calcPSAR(bars, p.step, p.maxStep)
    case 'ichimoku': return calcIchimoku(bars, p.tenkan, p.kijun, p.senkouB)
    case 'boll': {
      const mid = calcSMA(src, p.length), sd = calcStdev(src, p.length)
      return { up: mid.map((m, i) => m != null && sd[i] != null ? m + p.mult * sd[i] : null), mid, dn: mid.map((m, i) => m != null && sd[i] != null ? m - p.mult * sd[i] : null) }
    }
    case 'kc': {
      const mid = calcEMA(bars.map((b) => b.close), p.length), atr = calcATR(bars, p.length)
      return { up: mid.map((m, i) => m != null && atr[i] != null ? m + p.mult * atr[i] : null), mid, dn: mid.map((m, i) => m != null && atr[i] != null ? m - p.mult * atr[i] : null) }
    }
    case 'dc': {
      const up = calcHighest(bars.map((b) => b.high), p.length), dn = calcLowest(bars.map((b) => b.low), p.length)
      return { up, mid: up.map((u, i) => u != null && dn[i] != null ? (u + dn[i]) / 2 : null), dn }
    }
    case 'env': {
      const mid = calcSMA(src, p.length), k = (p.pct || 3) / 100
      return { up: mid.map((m) => m != null ? m * (1 + k) : null), mid, dn: mid.map((m) => m != null ? m * (1 - k) : null) }
    }
    case 'vol': { const vols = bars.map((b) => b.volume || 0); return { vols, ma: p.maLen > 0 ? calcSMA(vols, p.maLen) : null } }
    case 'macd': {
      const f = calcEMA(src, p.fast), s = calcEMA(src, p.slow)
      const dif = src.map((_, i) => f[i] != null && s[i] != null ? f[i] - s[i] : null)
      const dea = calcEMA(dif, p.signal)
      return { dif, dea, hist: dif.map((v, i) => v != null && dea[i] != null ? (v - dea[i]) * 2 : null) }
    }
    case 'rsi': return { line: calcRSI(src, p.length) }
    case 'stoch': return calcStoch(bars, p.kLen, p.dSmooth)
    case 'stochrsi': {
      const r = calcRSI(src, p.length), hi = calcHighest(r, p.length), lo = calcLowest(r, p.length)
      const raw = r.map((v, i) => (v != null && hi[i] != null && lo[i] != null && hi[i] !== lo[i]) ? ((v - lo[i]) / (hi[i] - lo[i])) * 100 : null)
      const K = calcSMA(raw, 3), D = calcSMA(K, p.dSmooth || 3)
      return { K, D }
    }
    case 'kdj': return calcKDJ(bars, p.kLen, p.dSmooth)
    case 'cci': return { line: calcCCI(bars, p.length) }
    case 'wr': return { line: calcWR(bars, p.length) }
    case 'roc': { const n = Math.max(1, Math.round(p.length)); return { line: src.map((v, i) => i >= n && src[i - n] ? ((v - src[i - n]) / src[i - n]) * 100 : null) } }
    case 'mom': { const n = Math.max(1, Math.round(p.length)); return { line: src.map((v, i) => i >= n ? v - src[i - n] : null) } }
    case 'atr': return { line: calcATR(bars, p.length) }
    case 'adx': return calcADX(bars, p.length)
    case 'bbw': {
      const mid = calcSMA(src, p.length), sd = calcStdev(src, p.length)
      return { line: mid.map((m, i) => m && sd[i] != null ? ((4 * p.mult * sd[i]) / m) * 100 : null) }
    }
    case 'obv': { const obv = calcOBV(bars); return { line: obv, ma: p.maLen > 0 ? calcSMA(obv, p.maLen) : null } }
    case 'mfi': return { line: calcMFI(bars, p.length) }
    case 'cmf': return { line: calcCMF(bars, p.length) }
    case 'pine': return executePineScript(inst.code, bars, inst.paramOverrides || {})
    default: return {}
  }
}

// ---------------------------------------------------------------------------
// Pine Script v5 Safe Interpreter
// ---------------------------------------------------------------------------
const PINE_COLORS = { 'color.blue': '#2962ff', 'color.red': '#f23645', 'color.green': '#089981', 'color.orange': '#f59e0b', 'color.purple': '#6d28d9', 'color.teal': '#14b8a6', 'color.gray': '#787b86' }
function resolvePineColor(raw, fb = '#2962ff') {
  if (!raw) return fb
  const s = raw.trim().replace(/^["']|["']$/g, '')
  return PINE_COLORS[s] || (/^#[0-9a-fA-F]{3,8}$/.test(s) ? s : fb)
}
function splitArgs(str) {
  const out = []; let cur = '', d = 0, q = null
  for (let i = 0; i < str.length; i++) {
    const ch = str[i]
    if (q) { cur += ch; if (ch === q) q = null; continue }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue }
    if (ch === '(' || ch === '[') d++; else if (ch === ')' || ch === ']') d--
    else if (ch === ',' && d === 0) { out.push(cur.trim()); cur = ''; continue }
    cur += ch
  }
  if (cur.trim()) out.push(cur.trim())
  return out
}
function parseCallArgs(argStr) {
  const pos = [], kw = {}
  for (const a of splitArgs(argStr)) {
    const eq = a.indexOf('=')
    if (eq > 0 && /^[a-zA-Z_]\w*$/.test(a.slice(0, eq).trim())) kw[a.slice(0, eq).trim()] = a.slice(eq + 1).trim()
    else pos.push(a)
  }
  return { pos, kw }
}

export function executePineScript(code, bars, overrides = {}) {
  const t0 = performance.now(), n = bars.length
  const env = {
    open: bars.map((b) => b.open), high: bars.map((b) => b.high), low: bars.map((b) => b.low),
    close: bars.map((b) => b.close), volume: bars.map((b) => b.volume || 0),
    hl2: bars.map((b) => (b.high + b.low) / 2), hlc3: bars.map((b) => (b.high + b.low + b.close) / 3),
  }
  const meta = { title: 'Pine Script', overlay: true, isStrategy: false }
  const inputs = [], plots = [], hlines = [], shapes = []
  const toSer = (v) => Array.isArray(v) ? v : new Array(n).fill(Number.isFinite(Number(v)) ? Number(v) : null)

  const evalExpr = (expr, barCtx = null) => {
    const s = expr.trim()
    if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s)
    if (s === 'true') return true; if (s === 'false') return false
    if (/^["'].*["']$/.test(s)) return s.slice(1, -1)
    if (barCtx) {
      if (barCtx.localEnv && Object.prototype.hasOwnProperty.call(barCtx.localEnv, s)) return barCtx.localEnv[s]
      if (s === 'strategy.position_size') return barCtx.strategy.direction || 0
      if (s === 'strategy.position_avg_price') return barCtx.strategy.entryPx != null ? barCtx.strategy.entryPx : 0
      if (s === 'strategy.long') return 1
      if (s === 'strategy.short') return -1
      if (s === 'na') return null
      if (s in env) {
        const v = env[s]
        return Array.isArray(v) ? v[barCtx.i] : v
      }
    }
    if (s in env) return env[s]

    if (s.startsWith('(') && s.endsWith(')')) {
      let d = 0, w = true
      for (let i = 0; i < s.length - 1; i++) { if (s[i] === '(') d++; else if (s[i] === ')') { d--; if (d === 0) { w = false; break } } }
      if (w) return evalExpr(s.slice(1, -1), barCtx)
    }

    for (const ops of [[' or '], [' and '], ['>=', '<=', '>', '<'], ['+', '-'], ['*', '/']]) {
      let d = 0, q = null
      for (let i = s.length - 1; i >= 0; i--) {
        const ch = s[i]; if (q) { if (ch === q) q = null; continue }
        if (ch === '"' || ch === "'") { q = ch; continue }
        if (ch === ')' || ch === ']') d++; else if (ch === '(' || ch === '[') d--
        if (d !== 0) continue
        for (const op of ops) {
          if (s.slice(i - op.length + 1, i + 1) === op && i - op.length + 1 > 0) {
            const ls = s.slice(0, i - op.length + 1).trim(), rs = s.slice(i + 1).trim()
            if (!ls || !rs) continue
            const L = evalExpr(ls, barCtx), R = evalExpr(rs, barCtx)
            const fnOp = (x, y) => op === ' or ' ? (!!x || !!y) : op === ' and ' ? (!!x && !!y) : op === '+' ? x + y : op === '-' ? x - y : op === '*' ? x * y : op === '/' ? (y === 0 ? null : x / y) : op === '>' ? x > y : op === '<' ? x < y : op === '>=' ? x >= y : x <= y
            if (!Array.isArray(L) && !Array.isArray(R)) return fnOp(L, R)
            const la = toSer(L), ra = toSer(R)
            return la.map((lv, idx) => (op === ' or ' || op === ' and ') ? fnOp(lv, ra[idx]) : ((lv != null && ra[idx] != null) ? fnOp(lv, ra[idx]) : null))
          }
        }
      }
    }

    const lb = s.match(/^([a-zA-Z_]\w*)\[(\d+)\]$/)
    if (lb && lb[1] in env) {
      const a = toSer(env[lb[1]]), off = Number(lb[2])
      if (barCtx) return barCtx.i >= off ? a[barCtx.i - off] : null
      return a.map((_, i) => i >= off ? a[i - off] : null)
    }
    const inpM = s.match(/^input\.(int|float)\(([\s\S]*)\)$/)
    if (inpM) {
      const { pos, kw } = parseCallArgs(inpM[2])
      return { __pineInput: true, kind: inpM[1], defVal: Number(pos[0] ?? kw.defval ?? 14), title: (pos[1] ?? kw.title ?? 'Param').replace(/^["']|["']$/g, '') }
    }
    const taM = s.match(/^ta\.([a-zA-Z_]\w*)\(([\s\S]*)\)$/)
    if (taM) {
      const fn = taM[1], { pos } = parseCallArgs(taM[2])
      if (fn === 'sma') return calcSMA(toSer(evalExpr(pos[0])), Number(evalExpr(pos[1])))
      if (fn === 'ema') return calcEMA(toSer(evalExpr(pos[0])), Number(evalExpr(pos[1])))
      if (fn === 'wma') return calcWMA(toSer(evalExpr(pos[0])), Number(evalExpr(pos[1])))
      if (fn === 'hma') return calcHMA(toSer(evalExpr(pos[0])), Number(evalExpr(pos[1])))
      if (fn === 'rsi') return calcRSI(toSer(evalExpr(pos[0])), Number(evalExpr(pos[1])))
      if (fn === 'atr') return calcATR(bars, Number(evalExpr(pos[0])))
      if (fn === 'highest') return calcHighest(toSer(evalExpr(pos[0])), Number(evalExpr(pos[1])))
      if (fn === 'lowest') return calcLowest(toSer(evalExpr(pos[0])), Number(evalExpr(pos[1])))
      if (fn === 'stdev') return calcStdev(toSer(evalExpr(pos[0])), Number(evalExpr(pos[1])))
      if (fn === 'vwap') return calcVWAP(bars)
      if (fn === 'vwma') return calcVWMA(bars, Number(evalExpr(pos[1] ?? 20)))
      if (fn === 'supertrend') return calcSuperTrend(bars, Number(evalExpr(pos[1] ?? 10)), Number(evalExpr(pos[0] ?? 3))).line
      if (fn === 'crossover' || fn === 'crossunder') {
        const a = toSer(evalExpr(pos[0])), b = toSer(evalExpr(pos[1]))
        return a.map((_, i) => (i > 0 && a[i] != null && b[i] != null && a[i - 1] != null && b[i - 1] != null)
          ? (fn === 'crossover' ? a[i - 1] <= b[i - 1] && a[i] > b[i] : a[i - 1] >= b[i - 1] && a[i] < b[i]) : false)
      }
      throw new Error(`Unsupported ta.${fn}()`)
    }
    throw new Error(`Syntax error: ${s}`)
  }

  const rawLines = String(code || '').split(/\r?\n/)
  const parseSeq = (startIdx, minIndent) => {
    const out = []
    let idx = startIdx
    while (idx < rawLines.length) {
      const noComment = rawLines[idx].replace(/\/\/.*$/, '')
      if (!noComment.trim()) { idx++; continue }
      const indent = (noComment.match(/^[ \t]*/) || [''])[0].replace(/\t/g, '    ').length
      if (indent < minIndent) break
      const text = noComment.trim()
      if (/^else(?:\s|$)/.test(text)) break
      const ifM = text.match(/^if\s+([\s\S]+)$/)
      if (ifM) {
        const node = { type: 'if', branches: [{ cond: ifM[1].trim(), body: [] }], lineNo: idx + 1 }
        const parentIndent = indent
        idx++
        const firstBody = parseSeq(idx, parentIndent + 1)
        node.branches[0].body = firstBody.list
        idx = firstBody.idx
        while (idx < rawLines.length) {
          const l2 = rawLines[idx].replace(/\/\/.*$/, '')
          if (!l2.trim()) { idx++; continue }
          const ind2 = (l2.match(/^[ \t]*/) || [''])[0].replace(/\t/g, '    ').length
          if (ind2 !== parentIndent) break
          const t2 = l2.trim()
          const eiM = t2.match(/^else\s+if\s+([\s\S]+)$/)
          if (eiM) {
            idx++
            const br = parseSeq(idx, parentIndent + 1)
            node.branches.push({ cond: eiM[1].trim(), body: br.list })
            idx = br.idx
            continue
          }
          if (/^else\s*$/.test(t2)) {
            idx++
            const br = parseSeq(idx, parentIndent + 1)
            node.branches.push({ cond: null, body: br.list })
            idx = br.idx
          }
          break
        }
        out.push(node)
        continue
      }
      out.push({ type: 'line', text, lineNo: idx + 1 })
      idx++
    }
    return { list: out, idx }
  }
  const stmts = parseSeq(0, 0).list
  const perBarStmts = []

  for (const st of stmts) {
    if (st.type === 'if') { perBarStmts.push(st); continue }
    const raw = st.text
    const declM = raw.match(/^(indicator|strategy)\(([\s\S]*)\)$/)
    if (declM) {
      meta.isStrategy = declM[1] === 'strategy'
      const { pos, kw } = parseCallArgs(declM[2])
      if (pos[0] || kw.title) meta.title = (pos[0] || kw.title).replace(/^["']|["']$/g, '')
      if (kw.overlay != null) meta.overlay = kw.overlay === 'true'
      continue
    }
    const plotM = raw.match(/^plot\(([\s\S]*)\)$/)
    if (plotM) {
      const { pos, kw } = parseCallArgs(plotM[1])
      plots.push({ title: (kw.title || pos[1] || `Plot ${plots.length + 1}`).replace(/^["']|["']$/g, ''), series: toSer(evalExpr(pos[0] || kw.series)), color: resolvePineColor(kw.color, ['#2962ff', '#f59e0b', '#6d28d9'][plots.length % 3]), width: Number(kw.linewidth || 1.4) })
      continue
    }
    const hlM = raw.match(/^hline\(([\s\S]*)\)$/)
    if (hlM) {
      const { pos, kw } = parseCallArgs(hlM[1])
      hlines.push({ price: Number(evalExpr(pos[0] || kw.price)), title: (kw.title || '').replace(/^["']|["']$/g, ''), color: resolvePineColor(kw.color, '#787b86') })
      continue
    }
    const shM = raw.match(/^plotshape\(([\s\S]*)\)$/)
    if (shM) {
      const { pos, kw } = parseCallArgs(shM[1])
      const cond = evalExpr(pos[0] || kw.series)
      shapes.push({ cond: Array.isArray(cond) ? cond : [], style: (kw.style || 'shape.triangleup').trim(), location: (kw.location || 'location.belowbar').trim(), color: resolvePineColor(kw.color, '#089981'), text: (kw.text || '').replace(/^["']|["']$/g, '') })
      continue
    }
    if (/^strategy\.(entry|exit|close)\s*\(/.test(raw)) { perBarStmts.push(st); continue }
    if (/^(alert|bgcolor|barcolor|plotcandle|plotbar)\s*\(/.test(raw)) continue
    const asgM = raw.match(/^([a-zA-Z_]\w*)\s*:?=\s*([\s\S]+)$/)
    if (asgM) {
      const val = evalExpr(asgM[2])
      if (val && val.__pineInput) {
        const fv = (asgM[1] in overrides) ? Number(overrides[asgM[1]]) : val.defVal
        inputs.push({ key: asgM[1], title: val.title, defVal: val.defVal, value: fv, kind: val.kind })
        env[asgM[1]] = fv
      } else env[asgM[1]] = val
      continue
    }
    throw new Error(`Line ${st.lineNo}: ${raw.slice(0, 36)}`)
  }

  const strategySim = {
    direction: 0, entryPx: null, entryTime: null, entryBar: -1,
    pendingExit: null, trades: [], sawStrategy: false,
  }
  const closeSimTrade = (i, exitPx) => {
    if (!strategySim.direction) return
    const entryPx = strategySim.entryPx
    const r = strategySim.direction > 0
      ? (exitPx - entryPx) / Math.max(1e-9, entryPx)
      : (entryPx - exitPx) / Math.max(1e-9, entryPx)
    strategySim.trades.push({
      entryTime: strategySim.entryTime, exitTime: bars[i].time,
      entryPx, exitPx, retPct: r * 100,
    })
    strategySim.direction = 0
    strategySim.entryPx = null
    strategySim.entryTime = null
    strategySim.entryBar = -1
    strategySim.pendingExit = null
  }
  const execBlockList = (list, i, barCtx) => {
    for (const node of list) {
      if (node.type === 'if') {
        let matched = false
        for (const br of node.branches) {
          if (br.cond == null) { matched = true }
          else {
            const cv = evalExpr(br.cond, barCtx)
            const truthy = Array.isArray(cv) ? !!cv[i] : !!cv
            if (truthy) matched = true
          }
          if (matched) {
            const childCtx = { i, strategy: strategySim, localEnv: Object.assign({}, barCtx.localEnv) }
            execBlockList(br.body, i, childCtx)
            break
          }
        }
        continue
      }
      const text = node.text
      if (/^strategy\.entry\s*\(/.test(text)) {
        const m = text.match(/^strategy\.entry\s*\(([\s\S]*)\)$/)
        if (!m) throw new Error(`Line ${node.lineNo}: ${text.slice(0, 36)}`)
        const { pos } = parseCallArgs(m[1])
        const dirRaw = String(pos[1] || '').trim()
        let dir = 0
        if (/strategy\.long\b/.test(dirRaw)) dir = 1
        else if (/strategy\.short\b/.test(dirRaw)) dir = -1
        else dir = Number(evalExpr(dirRaw, barCtx)) || 0
        strategySim.sawStrategy = true
        if (!dir) continue
        if (strategySim.direction !== 0) {
          if (strategySim.direction === dir) continue
          closeSimTrade(i, bars[i].close)
        }
        strategySim.direction = dir
        strategySim.entryPx = bars[i].close
        strategySim.entryTime = bars[i].time
        strategySim.entryBar = i
        strategySim.pendingExit = null
        continue
      }
      if (/^strategy\.exit\s*\(/.test(text)) {
        const m = text.match(/^strategy\.exit\s*\(([\s\S]*)\)$/)
        if (!m) throw new Error(`Line ${node.lineNo}: ${text.slice(0, 36)}`)
        const { kw } = parseCallArgs(m[1])
        if (!strategySim.direction) continue
        const stopV = kw.stop != null ? evalExpr(kw.stop, barCtx) : null
        const limitV = kw.limit != null ? evalExpr(kw.limit, barCtx) : null
        const stopPx = stopV != null && Number.isFinite(Number(stopV)) ? Number(stopV) : null
        const limitPx = limitV != null && Number.isFinite(Number(limitV)) ? Number(limitV) : null
        if (stopPx != null || limitPx != null) strategySim.pendingExit = { stop: stopPx, limit: limitPx }
        strategySim.sawStrategy = true
        continue
      }
      if (/^strategy\.close\s*\(/.test(text)) {
        strategySim.sawStrategy = true
        if (strategySim.direction) closeSimTrade(i, bars[i].close)
        continue
      }
      const asgM = text.match(/^([a-zA-Z_]\w*)\s*:?=\s*([\s\S]+)$/)
      if (asgM) {
        barCtx.localEnv[asgM[1]] = evalExpr(asgM[2], barCtx)
        continue
      }
      if (/^(plot|plotshape|hline|alert|label|bgcolor|barcolor)\s*\(/.test(text)) continue
      throw new Error(`Line ${node.lineNo}: ${text.slice(0, 36)}`)
    }
  }

  if (perBarStmts.length) {
    for (let i = 0; i < n; i++) {
      if (strategySim.direction && strategySim.pendingExit) {
        const b = bars[i], d = strategySim.direction, ex = strategySim.pendingExit
        const hitStop = ex.stop != null && (d > 0 ? b.low <= ex.stop : b.high >= ex.stop)
        const hitLimit = ex.limit != null && (d > 0 ? b.high >= ex.limit : b.low <= ex.limit)
        if (hitStop) { closeSimTrade(i, ex.stop) }
        else if (hitLimit) { closeSimTrade(i, ex.limit) }
      }
      const barCtx = { i, strategy: strategySim, localEnv: {} }
      execBlockList(perBarStmts, i, barCtx)
    }
    if (strategySim.direction && n) closeSimTrade(n - 1, bars[n - 1].close)
  }

  let strategyStats = null
  if (strategySim.sawStrategy) {
    const trades = strategySim.trades
    let eq = 100, pk = 100, dd = 0
    for (const tr of trades) {
      eq *= (1 + tr.retPct / 100)
      pk = Math.max(pk, eq)
      dd = Math.min(dd, (eq - pk) / pk)
    }
    const gw = trades.filter((x) => x.retPct > 0).reduce((s, x) => s + x.retPct, 0)
    const gl = Math.abs(trades.filter((x) => x.retPct <= 0).reduce((s, x) => s + x.retPct, 0))
    strategyStats = {
      netPct: eq - 100,
      winRate: trades.length ? (trades.filter((x) => x.retPct > 0).length / trades.length) * 100 : 0,
      profitFactor: gl > 0 ? gw / gl : (gw > 0 ? 9.9 : 0),
      maxDDPct: Math.abs(dd) * 100,
      count: trades.length,
      trades: trades.slice(-8).reverse(),
    }
    meta.execution = 'local approximate backtest: strategy.entry at bar close, stop/limit on subsequent bars, no fees/slippage modeled'
  } else if (meta.isStrategy && shapes.length >= 2) {
    const buys = shapes[0].cond, sells = shapes[1].cond, trades = []
    let pos = null, eq = 100, pk = 100, dd = 0
    for (let i = 0; i < n; i++) {
      if (!pos && buys[i]) pos = { entryPx: bars[i].close, entryTime: bars[i].time }
      else if (pos && (sells[i] || i === n - 1)) {
        const r = (bars[i].close - pos.entryPx) / Math.max(1e-9, pos.entryPx)
        eq *= (1 + r); pk = Math.max(pk, eq); dd = Math.min(dd, (eq - pk) / pk)
        trades.push({ entryTime: pos.entryTime, exitTime: bars[i].time, entryPx: pos.entryPx, exitPx: bars[i].close, retPct: r * 100 })
        pos = null
      }
    }
    const gw = trades.filter((x) => x.retPct > 0).reduce((s, x) => s + x.retPct, 0)
    const gl = Math.abs(trades.filter((x) => x.retPct <= 0).reduce((s, x) => s + x.retPct, 0))
    strategyStats = {
      netPct: eq - 100,
      winRate: trades.length ? (trades.filter((x) => x.retPct > 0).length / trades.length) * 100 : 0,
      profitFactor: gl > 0 ? gw / gl : (gw > 0 ? 9.9 : 0),
      maxDDPct: Math.abs(dd) * 100,
      count: trades.length,
      trades: trades.slice(-8).reverse(),
    }
  }
  return { meta, inputs, plots, hlines, shapes, strategyStats, elapsedMs: +(performance.now() - t0).toFixed(1) }
}

// ---------------------------------------------------------------------------
// Real O2 Backend Data & Drawing Adapters
// ---------------------------------------------------------------------------
export function normalizeO2Bars(rawBars, interval = '1d') {
  if (!Array.isArray(rawBars) || !rawBars.length) return []
  const byTime = new Map()
  for (const b of rawBars) {
    if (!b) continue
    const rawT = String(b.time ?? b.date ?? '').trim()
    const o = Number(b.open), h = Number(b.high), l = Number(b.low), c = Number(b.close)
    if (!rawT || !Number.isFinite(c)) continue
    byTime.set(rawT, {
      rawTime: rawT,
      open: Number.isFinite(o) ? o : c,
      high: Number.isFinite(h) ? h : Math.max(o || c, c),
      low: Number.isFinite(l) ? l : Math.min(o || c, c),
      close: c,
      volume: Number(b.volume ?? b.vol ?? 0) || 0,
    })
  }
  const sorted = Array.from(byTime.values()).sort((a, b) => a.rawTime.localeCompare(b.rawTime))
  return sorted.map((b, idx) => {
    let shortTime = b.rawTime
    if (b.rawTime.length >= 16) {
      shortTime = interval === '60m' ? b.rawTime.slice(5, 13) + 'h' : b.rawTime.slice(11, 16)
    } else if (b.rawTime.length === 10) {
      shortTime = interval === '1M' ? b.rawTime.slice(0, 7) : interval === '1w' ? b.rawTime.slice(2, 7) : b.rawTime.slice(5, 10)
    }
    return { idx, time: b.rawTime, shortTime, open: b.open, high: b.high, low: b.low, close: b.close, volume: b.volume }
  })
}

export function alignOverlayBarsToPrimary(primaryBars, overlayBars) {
  if (!primaryBars.length || !overlayBars.length) return []
  const map = new Map()
  for (const b of overlayBars) {
    map.set(b.time, b)
    if (b.time.length >= 10) map.set(b.time.slice(0, 10), b)
  }
  let last = null
  return primaryBars.map((pb, idx) => {
    const hit = map.get(pb.time) || map.get(pb.time.slice(0, 10))
    if (hit) last = hit
    const src = hit || last || overlayBars[0]
    return { idx, time: pb.time, shortTime: pb.shortTime, open: src.open, high: src.high, low: src.low, close: src.close, volume: src.volume }
  })
}

function _pad2(n) { return String(n).padStart(2, '0') }

export function parseChartTimeMs(raw) {
  if (raw == null || raw === '') return NaN
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return raw > 1e11 ? raw : raw * 1000
  }
  if (typeof raw === 'object' && raw && Number.isFinite(Number(raw.year))) {
    return Date.UTC(Number(raw.year), Math.max(0, Number(raw.month || 1) - 1), Number(raw.day || 1),
      Number(raw.hour || 0), Number(raw.minute || 0), Number(raw.second || 0))
  }
  const s = String(raw).trim()
  if (!s) return NaN
  const m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/)
  if (m) return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4] || 0), Number(m[5] || 0), Number(m[6] || 0))
  const ms = Date.parse(s)
  return Number.isFinite(ms) ? ms : NaN
}

export function drawingTimeHasClock(raw) {
  if (raw == null || raw === '') return false
  if (typeof raw === 'number') {
    const ms = parseChartTimeMs(raw)
    return Number.isFinite(ms) && (Math.abs(ms) % 86400000) !== 0
  }
  if (typeof raw === 'object' && !Array.isArray(raw)) {
    return raw.hour != null || raw.minute != null || raw.second != null
  }
  return /[ T]\d{1,2}:\d{2}/.test(String(raw))
}

export function normalizeDrawingTime(raw) {
  if (raw == null || raw === '') return ''
  if (typeof raw === 'string') {
    const s = raw.trim()
    const m = s.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/)
    if (m) {
      const d = `${m[1]}-${_pad2(m[2])}-${_pad2(m[3])}`
      if (m[4] == null) return d
      return `${d} ${_pad2(m[4])}:${m[5]}:${m[6] != null ? _pad2(m[6]) : '00'}`
    }
    return s
  }
  const ms = parseChartTimeMs(raw)
  if (!Number.isFinite(ms)) return String(raw || '')
  const dt = new Date(ms)
  const d = `${dt.getUTCFullYear()}-${_pad2(dt.getUTCMonth() + 1)}-${_pad2(dt.getUTCDate())}`
  if (!drawingTimeHasClock(raw)) return d
  return `${d} ${_pad2(dt.getUTCHours())}:${_pad2(dt.getUTCMinutes())}:${_pad2(dt.getUTCSeconds())}`
}

function _dateStrFromMs(ms) {
  const dt = new Date(ms)
  return `${dt.getUTCFullYear()}-${_pad2(dt.getUTCMonth() + 1)}-${_pad2(dt.getUTCDate())}`
}

function buildBarTimeIndex(bars) {
  const times = new Array(bars.length)
  let hasIntraday = false
  for (let i = 0; i < bars.length; i++) {
    const raw = bars[i] ? bars[i].time : ''
    times[i] = parseChartTimeMs(raw)
    if (String(raw || '').length > 10) hasIntraday = true
  }
  let stepMs = 0
  const diffs = []
  for (let i = 1; i < times.length; i++) {
    if (!Number.isFinite(times[i]) || !Number.isFinite(times[i - 1])) continue
    const d = times[i] - times[i - 1]
    if (d > 0) diffs.push(d)
  }
  if (diffs.length) {
    diffs.sort((a, b) => a - b)
    stepMs = diffs[Math.floor(diffs.length / 2)] || 0
  }
  let firstValid = -1, lastValid = -1, firstMs = NaN, lastMs = NaN
  for (let i = 0; i < times.length; i++) {
    if (!Number.isFinite(times[i])) continue
    if (firstValid < 0) { firstValid = i; firstMs = times[i] }
    lastValid = i; lastMs = times[i]
  }
  return { bars, times, hasIntraday, stepMs, firstValid, lastValid, firstMs, lastMs, _futureState: null }
}

const _barTimeCtxCache = new WeakMap()
function getBarTimeContext(bars, interval = '') {
  if (!Array.isArray(bars) || !bars.length) return buildBarTimeIndex([])
  let ctx = _barTimeCtxCache.get(bars)
  if (!ctx) { ctx = buildBarTimeIndex(bars); _barTimeCtxCache.set(bars, ctx) }
  if (interval && ['5m', '15m', '30m', '60m', '1d', '1w', '1M'].includes(String(interval))) ctx.interval = String(interval)
  return ctx
}

function _formatTimeForBars(ms, hasIntraday) {
  const dt = new Date(ms)
  if (!Number.isFinite(dt.getTime())) return ''
  const d = `${dt.getUTCFullYear()}-${_pad2(dt.getUTCMonth() + 1)}-${_pad2(dt.getUTCDate())}`
  if (!hasIntraday) return d
  return `${d} ${_pad2(dt.getUTCHours())}:${_pad2(dt.getUTCMinutes())}:${_pad2(dt.getUTCSeconds())}`
}

function _isWeekendDay(dayMs) {
  const d = new Date(dayMs).getUTCDay()
  return d === 0 || d === 6
}

function _nextBusinessDay(dayMs) {
  let t = dayMs + 86400000
  while (_isWeekendDay(t)) t += 86400000
  return t
}

function _addMonthsClamped(ms, add) {
  const dt = new Date(ms)
  const target = new Date(Date.UTC(dt.getUTCFullYear(), dt.getUTCMonth() + add, 1))
  const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate()
  return Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), Math.min(dt.getUTCDate(), lastDay))
}

function _getFutureState(ctx) {
  if (ctx._futureState) return ctx._futureState
  const state = { slots: [], makeNext: null }
  ctx._futureState = state
  const { bars, times, hasIntraday, stepMs, firstValid, lastValid, lastMs } = ctx
  if (firstValid < 0 || lastValid < 0 || !Number.isFinite(lastMs) || !(stepMs > 0)) return state
  if (hasIntraday) {
    const byDate = new Map()
    for (let i = firstValid; i <= lastValid; i++) {
      const ms = times[i]
      if (!Number.isFinite(ms)) continue
      const day = Math.floor(ms / 86400000) * 86400000
      const off = ms - day
      let arr = byDate.get(day)
      if (!arr) { arr = []; byDate.set(day, arr) }
      arr.push(off)
    }
    let schedule = null
    if (byDate.size >= 2) {
      for (const arr of byDate.values()) {
        if (!schedule || arr.length > schedule.length) schedule = arr
      }
      schedule = Array.from(new Set(schedule)).sort((a, b) => a - b)
      const span = schedule.length >= 2 ? schedule[schedule.length - 1] - schedule[0] : 0
      // Continuous markets (crypto / 24h instruments) span nearly a whole day; keep linear spacing.
      if (span >= 22 * 3600 * 1000 || schedule.length < 2) schedule = null
    }
    if (schedule) {
      const lastDay = Math.floor(lastMs / 86400000) * 86400000
      const firstFutureOff = schedule.find((off) => lastDay + off > lastMs + 1)
      let stateDay = lastDay
      let stateSlotIdx = firstFutureOff != null ? schedule.findIndex((off) => off === firstFutureOff) : schedule.length
      state.makeNext = () => {
        if (stateSlotIdx < schedule.length) {
          const ms = stateDay + schedule[stateSlotIdx]
          stateSlotIdx += 1
          return ms
        }
        stateDay = _nextBusinessDay(stateDay)
        stateSlotIdx = 1
        return stateDay + schedule[0]
      }
    } else {
      let k = 0
      state.makeNext = () => lastMs + (++k) * stepMs
    }
  } else {
    const lastDay = Math.floor(lastMs / 86400000) * 86400000
    const kind = _inferDateKind(ctx)
    if (kind === '1M') {
      let add = 0
      state.makeNext = () => _addMonthsClamped(lastDay, ++add)
    } else if (kind === '1w') {
      let day = lastDay
      state.makeNext = () => { day += 7 * 86400000; return day }
    } else {
      let day = lastDay
      state.makeNext = () => { day = _nextBusinessDay(day); return day }
    }
  }
  return state
}

function ensureFutureSlots(ctx, need) {
  const state = _getFutureState(ctx)
  while (state.slots.length < need && state.makeNext) {
    const ms = state.makeNext()
    if (!Number.isFinite(ms)) break
    state.slots.push(ms)
  }
  return state.slots
}

function _inferDateKind(ctx) {
  if (ctx.interval === '1M' || ctx.interval === '1w' || ctx.interval === '1d') return ctx.interval
  if (ctx.stepMs >= 20 * 86400000) return '1M'
  if (ctx.stepMs >= 4 * 86400000) return '1w'
  return '1d'
}

function _futureShortLabel(ms, ctx, interval = '') {
  const dt = new Date(ms)
  const yyyy = dt.getUTCFullYear(), mm = _pad2(dt.getUTCMonth() + 1), dd = _pad2(dt.getUTCDate())
  if (!ctx.hasIntraday) {
    const kind = interval === '1M' || interval === '1w' ? interval : _inferDateKind(ctx)
    if (kind === '1M') return `${yyyy}-${mm}`
    if (kind === '1w') return `${String(yyyy).slice(2)}-${mm}`
    return `${mm}-${dd}`
  }
  return `${mm}-${dd} ${_pad2(dt.getUTCHours())}:${_pad2(dt.getUTCMinutes())}`
}

export function getFutureTimeline(bars, interval = '', count = 48) {
  if (!Array.isArray(bars) || !bars.length) return []
  const ctx = getBarTimeContext(bars, interval)
  const take = Math.max(0, Math.round(count) || 0)
  const slots = ensureFutureSlots(ctx, take).slice(0, take)
  return slots.map((ms) => ({
    ms,
    time: _formatTimeForBars(ms, ctx.hasIntraday),
    shortTime: _futureShortLabel(ms, ctx, interval),
  }))
}

function _futureIndexForMs(targetMs, ctx) {
  const { bars, times, stepMs, lastValid, lastMs } = ctx
  const n = bars.length
  if (lastValid < 0 || !Number.isFinite(lastMs)) return n - 1
  const state = _getFutureState(ctx)
  if (!state.makeNext) {
    return stepMs > 0 ? Math.min(n + 20000, lastValid + (targetMs - lastMs) / stepMs) : n - 1
  }
  let guard = 0
  while (state.slots.length < 4096 && guard < 4096 &&
    (!state.slots.length || state.slots[state.slots.length - 1] < targetMs)) {
    const ms = state.makeNext()
    if (!Number.isFinite(ms)) break
    state.slots.push(ms)
    guard++
  }
  const slots = state.slots
  if (!slots.length) return n - 1
  const baseFutureIdx = lastValid + 1
  if (targetMs <= slots[0]) {
    const span = slots[0] - lastMs
    return span > 0 ? lastValid + Math.max(0, (targetMs - lastMs) / span) : baseFutureIdx
  }
  for (let i = 0; i < slots.length; i++) {
    if (targetMs === slots[i]) return baseFutureIdx + i
    if (targetMs < slots[i]) {
      const prevMs = i === 0 ? lastMs : slots[i - 1]
      const prevIdx = i === 0 ? lastValid : baseFutureIdx + i - 1
      const span = slots[i] - prevMs
      return prevIdx + (span > 0 ? (targetMs - prevMs) / span : 0)
    }
  }
  const lastSlot = slots[slots.length - 1]
  const lastIdx = baseFutureIdx + slots.length - 1
  return stepMs > 0 ? lastIdx + (targetMs - lastSlot) / stepMs : lastIdx
}

function timeToBarIdxFromIndex(rawTime, idxCtx) {
  const { bars, times, hasIntraday, stepMs, firstValid, lastValid, firstMs, lastMs } = idxCtx
  const n = bars.length
  if (!n) return 0
  if (rawTime == null || rawTime === '') return n - 1
  const targetMs = parseChartTimeMs(rawTime)
  if (!Number.isFinite(targetMs)) {
    const s = String(rawTime).trim()
    const exact = bars.findIndex((b) => b.time === s || b.time.slice(0, 10) === s.slice(0, 10))
    return exact >= 0 ? exact : n - 1
  }
  if (firstValid < 0) return n - 1
  const hasClock = drawingTimeHasClock(rawTime)
  const targetDate = _dateStrFromMs(targetMs)
  if (hasIntraday && hasClock) {
    if (targetMs > lastMs) return _futureIndexForMs(targetMs, idxCtx)
    if (targetMs < firstMs) {
      return stepMs > 0 ? Math.max(-20000, firstValid + (targetMs - firstMs) / stepMs) : firstValid
    }
    for (let i = firstValid; i <= lastValid; i++) if (times[i] === targetMs) return i
    let best = firstValid, bestDiff = Infinity
    for (let i = firstValid; i <= lastValid; i++) {
      if (!Number.isFinite(times[i])) continue
      const diff = Math.abs(times[i] - targetMs)
      if (diff < bestDiff) { bestDiff = diff; best = i }
    }
    return best
  }
  if (hasIntraday && !hasClock) {
    // Date-only anchor from 1d/1w/1M shown on intraday bars: corresponds to that session's close bar.
    const lastDay = Math.floor(lastMs / 86400000) * 86400000
    const closeOffset = lastMs - lastDay
    const effMs = Math.floor(targetMs / 86400000) * 86400000 + closeOffset
    const firstDate = _dateStrFromMs(firstMs)
    const lastDate = _dateStrFromMs(lastMs)
    if (targetDate > lastDate) return _futureIndexForMs(effMs, idxCtx)
    if (targetDate < firstDate) {
      return stepMs > 0 ? Math.max(-20000, firstValid + (effMs - firstMs) / stepMs) : firstValid
    }
    let lastSame = -1, firstAfter = -1
    for (let i = firstValid; i <= lastValid; i++) {
      if (!Number.isFinite(times[i])) continue
      const d = _dateStrFromMs(times[i])
      if (d === targetDate) lastSame = i
      else if (d > targetDate && firstAfter < 0) firstAfter = i
    }
    if (lastSame >= 0) return lastSame
    if (firstAfter >= 0) return firstAfter
    return lastValid
  }
  // Date-only bars (1d / 1w / 1M): exact date, period bar after it, or projected future/past slots.
  if (targetMs > lastMs) return _futureIndexForMs(targetMs, idxCtx)
  if (targetMs < firstMs) {
    return stepMs > 0 ? Math.max(-20000, firstValid + (targetMs - firstMs) / stepMs) : firstValid
  }
  for (let i = firstValid; i <= lastValid; i++) if (times[i] === targetMs) return i
  let firstAfter = -1
  for (let i = firstValid; i <= lastValid; i++) {
    if (!Number.isFinite(times[i])) continue
    const d = _dateStrFromMs(times[i])
    if (d === targetDate) return i
    if (d > targetDate && firstAfter < 0) firstAfter = i
  }
  return firstAfter >= firstValid ? firstAfter : lastValid
}

export function timeToBarIdx(timeStr, bars, interval = '') {
  if (!Array.isArray(bars) || !bars.length) return 0
  return timeToBarIdxFromIndex(timeStr, getBarTimeContext(bars, interval))
}

export function barIdxToTime(idx, bars) {
  if (!bars.length) return ''
  const clamped = Math.max(0, Math.min(bars.length - 1, Math.round(idx)))
  return bars[clamped].time
}

function _canvasPoint(rawPt, idxCtx, fallbackIdx) {
  const bars = idxCtx.bars
  const hasRawTime = rawPt && rawPt.time != null && rawPt.time !== ''
  const rawTime = hasRawTime ? normalizeDrawingTime(rawPt.time) : ''
  let idx = fallbackIdx
  if (hasRawTime) idx = timeToBarIdxFromIndex(rawTime, idxCtx)
  else if (rawPt && rawPt.idx != null && Number.isFinite(Number(rawPt.idx))) {
    idx = Number(rawPt.idx)
  }
  const p = { idx, price: Number(rawPt && rawPt.price) }
  if (hasRawTime) {
    p.time = rawTime
    p.anchorIdx = idx
  }
  return p
}

export function o2DrawingsToCanvas(list, bars, interval = '') {
  if (!Array.isArray(list) || !bars.length) return []
  const idxCtx = getBarTimeContext(bars, interval)
  const out = []
  for (const raw of list) {
    if (!raw || typeof raw !== 'object') continue
    const pts = Array.isArray(raw.points) ? raw.points : []
    const st = raw.style || {}
    if (!pts.length && !raw.p1) continue
    const p1 = raw.p1
      ? _canvasPoint({ time: raw.p1.time, idx: raw.p1.idx, price: raw.p1.price }, idxCtx, bars.length - 1)
      : _canvasPoint(pts[0], idxCtx, bars.length - 1)
    if (!Number.isFinite(p1.price)) continue
    let p2 = null
    const rawP2 = raw.p2 || pts[1] || null
    if (rawP2) p2 = _canvasPoint(rawP2, idxCtx, p1.idx)
    let stop = raw.stop
    if (raw.kind === 'long-position' || raw.kind === 'short-position') {
      const isLong = raw.kind === 'long-position'
      const prof = Number(st.profitLevel)
      const stp = Number(st.stopLevel)
      const targetPx = Number.isFinite(prof) && prof > 0
        ? (isLong ? p1.price + prof : p1.price - prof)
        : (p2 && p2.price !== p1.price ? p2.price : (isLong ? p1.price * 1.05 : p1.price * 0.95))
      stop = Number.isFinite(stp) && stp > 0
        ? (isLong ? p1.price - stp : p1.price + stp)
        : (stop != null ? stop : (isLong ? p1.price * 0.97 : p1.price * 1.03))
      if (!p2) {
        const targetIdx = p1.idx + 12
        p2 = { idx: targetIdx, price: targetPx, time: barIdxToProjectedTime(targetIdx, bars, idxCtx), anchorIdx: targetIdx }
      } else {
        p2 = { ...p2, price: targetPx }
      }
    }
    out.push({
      id: raw.id || ('drw_' + Math.random().toString(36).slice(2, 9)),
      kind: raw.kind || 'trend-line',
      owner: raw.owner || 'user',
      color: raw.color || st.lineColor || st.color || undefined,
      label: raw.label || st.text || raw.text || '',
      text: raw.text || st.text || '',
      p1, p2, stop,
      offsetPrice: raw.offsetPrice != null ? raw.offsetPrice : (pts[2] ? Number(pts[2].price) - p1.price : undefined),
      userModified: raw.userModified != null ? !!raw.userModified : (raw.user_modified != null ? !!raw.user_modified : (raw.owner !== 'ai')),
      updatedAt: raw.updatedAt || raw.updated_at || 0,
      validation: raw.validation || null,
    })
  }
  return out
}

function barIdxToProjectedTime(idx, bars, idxCtx = null) {
  if (!bars.length) return ''
  const ctx = idxCtx || getBarTimeContext(bars)
  const n = bars.length
  const rounded = Math.round(Number(idx) || 0)
  if (rounded >= 0 && rounded < n) return bars[rounded].time
  if (rounded >= n) {
    const k = rounded - n
    const slots = ensureFutureSlots(ctx, k + 1)
    if (slots[k] != null) return _formatTimeForBars(slots[k], ctx.hasIntraday) || bars[n - 1].time
    if (Number.isFinite(ctx.lastMs) && ctx.stepMs > 0) {
      return _formatTimeForBars(ctx.lastMs + (rounded - ctx.lastValid) * ctx.stepMs, ctx.hasIntraday) || bars[n - 1].time
    }
    return bars[n - 1].time
  }
  if (rounded < 0 && Number.isFinite(ctx.firstMs) && ctx.stepMs > 0) {
    return _formatTimeForBars(ctx.firstMs + rounded * ctx.stepMs, ctx.hasIntraday) || bars[0].time
  }
  return bars[Math.max(0, Math.min(n - 1, rounded))].time
}

function _pointTimeForSave(p, bars, idxCtx = null) {
  if (!p) return ''
  const idx = Math.round(Number(p.idx) || 0)
  if (p.time && p.anchorIdx != null && idx === Math.round(Number(p.anchorIdx))) {
    return normalizeDrawingTime(p.time)
  }
  return barIdxToProjectedTime(idx, bars, idxCtx)
}

export function canvasDrawingsToO2(list, bars, interval = '') {
  if (!Array.isArray(list) || !bars.length) return []
  const idxCtx = getBarTimeContext(bars, interval)
  return list.map((d) => {
    const t1 = _pointTimeForSave(d.p1, bars, idxCtx)
    const t2 = d.p2 ? _pointTimeForSave(d.p2, bars, idxCtx) : t1
    const base = {
      id: d.id,
      kind: d.kind,
      owner: d.owner || 'user',
      points: d.p2 ? [{ time: t1, price: Number(d.p1.price) }, { time: t2, price: Number(d.p2.price) }] : [{ time: t1, price: Number(d.p1.price) }],
      style: {
        lineColor: d.color || (d.owner === 'ai' ? '#6d28d9' : '#2962ff'),
        text: typeof d.label === 'string' ? d.label : (d.text || ''),
      },
      text: d.text || (typeof d.label === 'string' ? d.label : ''),
      userModified: d.owner !== 'ai' || !!d.userModified,
      updatedAt: d.updatedAt || Date.now(),
    }
    if (d.validation) base.validation = d.validation
    if (d.kind === 'long-position' || d.kind === 'short-position') {
      base.points = [{ time: t1, price: Number(d.p1.price) }, { time: t2, price: Number(d.p1.price) }]
      base.style.profitLevel = Math.abs(Number(d.p2.price) - Number(d.p1.price))
      base.style.stopLevel = Math.abs(Number(d.p1.price) - Number(d.stop ?? d.p1.price))
    } else if (d.kind === 'parallel-channel' && d.offsetPrice != null) {
      base.points.push({ time: t1, price: Number(d.p1.price) + Number(d.offsetPrice) })
    }
    return base
  })
}

export function indDisplayTitle(inst) {
  const p = inst.params || {}
  const m = {
    ma: `SMA(${p.length})`, ma120: 'SMA(120)', ma250: 'SMA(250)', ema: `EMA(${p.length})`, wma: `WMA(${p.length})`, hma: `HMA(${p.length})`,
    vwma: `VWMA(${p.length})`, dema: `DEMA(${p.length})`, boll: `BOLL(${p.length},${p.mult})`,
    kc: `KC(${p.length},${p.mult})`, dc: `DC(${p.length})`, supertrend: `SuperTrend(${p.length},${p.mult})`,
    sar: `SAR(${p.step},${p.maxStep})`, ichimoku: `Ichimoku(${p.tenkan},${p.kijun},${p.senkouB})`,
    vwap: 'VWAP', env: `ENV(${p.length},${p.pct}%)`, vol: p.maLen ? `VOL(${p.maLen})` : 'VOL',
    macd: `MACD(${p.fast},${p.slow},${p.signal})`, rsi: `RSI(${p.length})`, stoch: `Stoch(${p.kLen},${p.dSmooth})`,
    stochrsi: `StochRSI(${p.length})`, kdj: `KDJ(${p.kLen},${p.dSmooth})`, cci: `CCI(${p.length})`,
    wr: `WR(${p.length})`, roc: `ROC(${p.length})`, mom: `MOM(${p.length})`, atr: `ATR(${p.length})`,
    adx: `ADX(${p.length})`, bbw: `BBW(${p.length})`, obv: 'OBV', mfi: `MFI(${p.length})`, cmf: `CMF(${p.length})`,
    news_flow: Number(p.horizonScale ?? 1) !== 1 ? `NEWS(${Number(p.horizonScale).toFixed(1)}×)` : 'NEWS',
    pine: inst.title || 'Pine Script',
  }
  return m[inst.type] || String(inst.type || '').toUpperCase()
}
