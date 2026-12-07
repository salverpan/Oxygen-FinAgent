export const DEFAULT_CUSTOM_CODE = `ma_fast = close.ewm(span=12, adjust=False).mean()
ma_slow = close.ewm(span=36, adjust=False).mean()
rsi = qf._calc_rsi(close, 14)

entries = (ma_fast > ma_slow) & (ma_fast.shift(1) <= ma_slow.shift(1)) & (rsi < 70)
exits = (ma_fast < ma_slow) | (rsi > 78)

overlays = {'EMA12': ma_fast, 'EMA36': ma_slow}
subpane = {'name': 'RSI14', 'kind': 'line', 'series': rsi, 'levels': [30, 78]}
`

export const CODE_SNIPPETS = [
  { label: 'EMA', insert: 'close.ewm(span=20, adjust=False).mean()' },
  { label: 'SMA', insert: 'close.rolling(20).mean()' },
  { label: 'RSI', insert: 'qf._calc_rsi(close, 14)' },
  { label: 'MACD', insert: 'qf._calc_macd_hist(close, 12, 26, 9)' },
  { label: '滚动高点', label_en: 'Rolling High', insert: 'high.shift(1).rolling(20).max()' },
  { label: '副图', label_en: 'Subpane', insert: "subpane = {'name': 'RSI', 'kind': 'line', 'series': rsi, 'levels': [30, 70]}" },
]

export const STRATEGY_PRESETS = [
  {
    id: 'p_hs300_ema',
    title: '沪深300 双均线',
    title_en: 'CSI 300 Dual MA',
    apply: (f) => {
      f.engine = 'vectorbt'; f.strategy = 'dual_ma'; f.symbol = '510300.SH'; f.benchmark = '000300.SH'
      f.sp.fast = 10; f.sp.slow = 30; f.sp.ema = true; f.custom_factor_ids = []
    },
  },
  {
    id: 'p_etf_rot',
    title: 'A股 ETF 轮动',
    title_en: 'CN ETF Rotation',
    apply: (f) => {
      f.engine = 'vectorbt'; f.strategy = 'etf_momentum_rotation'; f.universe = 'etf_pool'; f.benchmark = '000300.SH'
      f.sp.lookback = 20; f.sp.rebalance_days = 10; f.sp.top_k = 3; f.sp.abs_momentum_filter = true; f.sp.risk_adjusted = true; f.custom_factor_ids = []
    },
  },
  {
    id: 'p_us_rot',
    title: '美股核心轮动',
    title_en: 'US Core Rotation',
    apply: (f) => {
      f.engine = 'vectorbt'; f.strategy = 'etf_momentum_rotation'; f.universe = 'us_stocks'; f.benchmark = '^GSPC'
      f.sp.lookback = 20; f.sp.rebalance_days = 10; f.sp.top_k = 5; f.sp.abs_momentum_filter = true; f.sp.risk_adjusted = true; f.custom_factor_ids = []
    },
  },
  {
    id: 'p_qlib_lgb',
    title: '沪深300 多因子',
    title_en: 'CSI 300 Multi-Factor',
    apply: (f) => {
      f.engine = 'qlib'; f.strategy = 'qlib_multifactor'; f.universe = 'hs300'; f.benchmark = '000300.SH'
      f.sp.model_type = 'lightgbm'; f.sp.factor_set = 'alpha158_core'; f.sp.topk = 10; f.sp.n_drop = 2; f.sp.rebalance_days = 5; f.custom_factor_ids = []
    },
  },
]

export const QUICK_SYMBOLS = [
  { code: '510300.SH', label: '300ETF', label_en: 'CSI300 ETF' },
  { code: '518880.SH', label: '黄金ETF', label_en: 'Gold ETF' },
  { code: '600519.SH', label: '贵州茅台', label_en: 'Moutai' },
  { code: '0700.HK', label: '腾讯控股', label_en: 'Tencent' },
  { code: 'NVDA', label: 'NVDA', label_en: 'NVDA' },
  { code: 'AAPL', label: 'AAPL', label_en: 'AAPL' },
  { code: 'QQQ', label: 'QQQ', label_en: 'QQQ' },
  { code: 'BTC-USD', label: 'BTC', label_en: 'BTC' },
]

export const BENCHMARK_OPTIONS = [
  { value: '000300.SH', label: '沪深300', label_en: 'CSI 300' },
  { value: '000905.SH', label: '中证500', label_en: 'CSI 500' },
  { value: '000001.SH', label: '上证指数', label_en: 'SSE Comp' },
  { value: '^GSPC', label: '标普500', label_en: 'S&P 500' },
  { value: '^NDX', label: '纳斯达克100', label_en: 'Nasdaq 100' },
  { value: '^HSI', label: '恒生指数', label_en: 'Hang Seng' },
]

export const INTERVAL_OPTIONS = [
  { value: '1d', label: '日线 (1D)', label_en: 'Daily (1D)' },
  { value: '60m', label: '60分钟 (重采样)', label_en: '60m (Resampled)' },
  { value: '30m', label: '30分钟 (重采样)', label_en: '30m (Resampled)' },
  { value: '15m', label: '15分钟 (重采样)', label_en: '15m (Resampled)' },
  { value: '5m', label: '5分钟 (5m)', label_en: '5m' },
]

export const CN_TIER_OPTIONS = [
  { id: 'etf', label: '仅ETF', label_en: 'ETF Only' },
  { id: 'hs300', label: '沪深300', label_en: 'CSI 300' },
  { id: 'zz500', label: '中证500', label_en: 'CSI 500' },
  { id: 'all', label: '全A', label_en: 'All A-Shares' },
]

export const SYNC_PRESETS = [
  {
    id: 'standard',
    label: '轻量常用',
    label_en: 'Standard',
    desc: 'A股(沪深300+ETF) + 港股 + 美股 + 全球 · 日线 + 财报',
    desc_en: 'CN (CSI300+ETF) + HK + US + Global · 1D + Fundamentals',
    apply: (f) => {
      f.cnEnabled = true; f.cnTier = 'hs300'; f.cnEtf = true; f.include_delisted = false
      f.cn1d = true; f.cn5m = false; f.cnFund = true; f.cnMoneyflow = false
      f.hkEnabled = true; f.hk1d = true; f.hk5m = false
      f.usEnabled = true; f.usStocks = true; f.usEtf = true; f.us1d = true; f.us5m = false; f.usFund = true
      f.globalEnabled = true
      f.years = 5
    },
  },
  {
    id: 'full_cn',
    label: '全量机构库',
    label_en: 'Institutional Full',
    desc: '全A(含退市+ETF) + 港美全球 · 日线 + 财报 + 资金流',
    desc_en: 'All CN (incl. delisted+ETF) + HK/US/Global · 1D + Fundamentals + Flow',
    apply: (f) => {
      f.cnEnabled = true; f.cnTier = 'all'; f.cnEtf = true; f.include_delisted = true
      f.cn1d = true; f.cn5m = false; f.cnFund = true; f.cnMoneyflow = true
      f.hkEnabled = true; f.hk1d = true; f.hk5m = false
      f.usEnabled = true; f.usStocks = true; f.usEtf = true; f.us1d = true; f.us5m = false; f.usFund = true
      f.globalEnabled = true
      f.years = 10
    },
  },
  {
    id: 'intraday',
    label: '分钟择时',
    label_en: 'Intraday Timing',
    desc: 'A股(沪深300+ETF) 日线 + 5分钟(3年) · 港美日线+近60天5m',
    desc_en: 'CN (CSI300+ETF) 1D + 5m (3Y) · HK/US 1D + 60D 5m',
    apply: (f) => {
      f.cnEnabled = true; f.cnTier = 'hs300'; f.cnEtf = true; f.include_delisted = false
      f.cn1d = true; f.cn5m = true; f.cnFund = false; f.cnMoneyflow = false
      f.hkEnabled = true; f.hk1d = true; f.hk5m = true
      f.usEnabled = true; f.usStocks = true; f.usEtf = true; f.us1d = true; f.us5m = true; f.usFund = false
      f.globalEnabled = false
      f.years = 5; f.years_5m = 3
    },
  },
]

export const SYNC_POOL_OPTIONS = [
  { id: 'cn_all', label: 'A股全量', label_en: 'CN All' },
  { id: 'cn_fundamentals', label: 'A股财报', label_en: 'CN Financials' },
  { id: 'cn_5m', label: 'A股5m', label_en: 'CN 5m' },
  { id: 'cn_moneyflow', label: 'A股资金流', label_en: 'CN Money Flow' },
  { id: 'etf_pool', label: 'A股ETF', label_en: 'CN ETF' },
  { id: 'hk_stocks', label: '港股核心', label_en: 'HK Core' },
  { id: 'hk_5m', label: '港股5m', label_en: 'HK 5m' },
  { id: 'us_stocks', label: '美股核心', label_en: 'US Core' },
  { id: 'us_etf', label: '美股ETF', label_en: 'US ETF' },
  { id: 'us_5m', label: '美股5m', label_en: 'US 5m' },
  { id: 'us_fundamentals', label: '美股财报', label_en: 'US Financials' },
  { id: 'global', label: '全球宏观', label_en: 'Global Macro' },
  { id: 'hs300', label: '沪深300', label_en: 'CSI 300' },
  { id: 'zz500', label: '中证500', label_en: 'CSI 500' },
]

export const FACTOR_SETS = [
  { id: 'alpha158_core', label: 'Alpha158 量价', label_en: 'Alpha158 Price/Vol' },
  { id: 'alpha101_core', label: 'Alpha101 精选', label_en: 'Alpha101 Core' },
  { id: 'alpha_all_combo', label: '全因子组合', label_en: 'All Factors Combo' },
  { id: 'value_lowvol_quality', label: '价值低波质量', label_en: 'Value + LowVol + Quality' },
]

export const FACTOR_FAMILIES = [
  { id: 'ALL', label: '全部', label_en: 'All' },
  { id: 'Alpha158', label: 'Alpha158', label_en: 'Alpha158' },
  { id: 'Alpha101', label: 'Alpha101', label_en: 'Alpha101' },
  { id: 'Alpha191', label: 'Alpha191', label_en: 'Alpha191' },
  { id: 'TA-Lib', label: 'TA-Lib', label_en: 'TA-Lib' },
  { id: 'Fundamental', label: '基本面', label_en: 'Fundamental' },
  { id: 'Custom', label: '自定义', label_en: 'Custom' },
]

export const FORMULA_OPS = [
  { lbl: 'rank', insert: 'rank(close)' },
  { lbl: 'zscore', insert: 'zscore(close)' },
  { lbl: 'ts_mean', insert: 'ts_mean(close, 20)' },
  { lbl: 'ts_std', insert: 'ts_std(ret, 20)' },
  { lbl: 'ts_corr', insert: 'ts_corr(close, volume, 10)' },
  { lbl: 'delay', insert: 'delay(close, 5)' },
  { lbl: 'delta', insert: 'delta(close, 3)' },
]

export const FORMULA_FIELDS = [
  { lbl: 'open', insert: 'open' },
  { lbl: 'high', insert: 'high' },
  { lbl: 'low', insert: 'low' },
  { lbl: 'close', insert: 'close' },
  { lbl: 'volume', insert: 'volume' },
  { lbl: 'ret', insert: 'ret' },
  { lbl: 'pe_ttm', insert: 'pe_ttm' },
  { lbl: 'pb', insert: 'pb' },
  { lbl: 'roe', insert: 'roe' },
  { lbl: 'or_yoy', insert: 'or_yoy' },
  { lbl: 'netprofit_yoy', insert: 'netprofit_yoy' },
]

export const FORMULA_EXAMPLES = [
  { name: '量价背离反转', name_en: 'Price-Vol Divergence Reversal', expr: '-ts_corr(rank(delta(log(volume), 2)), rank((close - open) / open), 6)' },
  { name: '低波价值复合', name_en: 'Low-Vol Value Composite', expr: '-ts_std(ret, 20) + rank(1 / pe_ttm)' },
  { name: '缩量超跌反转', name_en: 'Low-Vol Oversold Reversal', expr: '-rank(close / delay(close, 5) - 1) * rank(ts_mean(volume, 5) / ts_mean(volume, 20))' },
]

export const SWEEP_DEFAULTS = {
  dual_ma: { xLabel: '快线', xLabel_en: 'Fast', xMin: 4, xMax: 28, xStep: 4, yLabel: '慢线', yLabel_en: 'Slow', yMin: 20, yMax: 120, yStep: 20 },
  macd_trend: { xLabel: '快线', xLabel_en: 'Fast', xMin: 6, xMax: 18, xStep: 3, yLabel: '慢线', yLabel_en: 'Slow', yMin: 18, yMax: 42, yStep: 6 },
  rsi_boll_reversion: { xLabel: '超卖', xLabel_en: 'Oversold', xMin: 20, xMax: 40, xStep: 4, yLabel: '超买', yLabel_en: 'Overbought', yMin: 60, yMax: 84, yStep: 4 },
  turtle_breakout: { xLabel: '突破', xLabel_en: 'Breakout', xMin: 10, xMax: 60, xStep: 10, yLabel: '离场', yLabel_en: 'Exit', yMin: 5, yMax: 30, yStep: 5 },
  etf_momentum_rotation: { xLabel: '回看', xLabel_en: 'Lookback', xMin: 5, xMax: 55, xStep: 10, yLabel: '持仓数', yLabel_en: 'Top-K', yMin: 1, yMax: 6, yStep: 1 },
}

export const MARKET_LABELS = {
  CN_STOCK: 'A股',
  CN_ETF: 'A股ETF',
  US_STOCK: '美股',
  US_ETF: '美股ETF',
  HK_STOCK: '港股',
  GLOBAL: '全球',
}

export const MARKET_LABELS_EN = {
  CN_STOCK: 'CN Stock',
  CN_ETF: 'CN ETF',
  US_STOCK: 'US Stock',
  US_ETF: 'US ETF',
  HK_STOCK: 'HK Stock',
  GLOBAL: 'Global',
}

export const STRATEGY_SHORT_NAMES = {
  dual_ma: '双均线',
  macd_trend: 'MACD趋势',
  rsi_boll_reversion: 'RSI布林',
  turtle_breakout: '海龟突破',
  etf_momentum_rotation: '动量轮动',
  factor_timing: '因子择时',
  custom_code: '自定义策略',
  qlib_multifactor: '多因子选股',
}

export const STRATEGY_SHORT_NAMES_EN = {
  dual_ma: 'Dual MA',
  macd_trend: 'MACD Trend',
  rsi_boll_reversion: 'RSI + BOLL',
  turtle_breakout: 'Turtle',
  etf_momentum_rotation: 'Momentum Rot.',
  factor_timing: 'Factor Timing',
  custom_code: 'Custom Script',
  qlib_multifactor: 'Multi-Factor',
}

export const ICONS = {
  paneLeft: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35"><rect x="1.75" y="2.25" width="12.5" height="11.5" rx="2"/><line x1="5.75" y1="2.25" x2="5.75" y2="13.75"/></svg>',
  paneBottom: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35"><rect x="1.75" y="2.25" width="12.5" height="11.5" rx="2"/><line x1="1.75" y1="10.25" x2="14.25" y2="10.25"/></svg>',
  paneRight: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35"><rect x="1.75" y="2.25" width="12.5" height="11.5" rx="2"/><line x1="10.25" y1="2.25" x2="10.25" y2="13.75"/></svg>',
  expand: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2.5h4v4M6.5 13.5h-4v-4M13.5 2.5L9 7M2.5 13.5L7 9"/></svg>',
  collapse: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M13 6.5H9.5V3M3 9.5h3.5V13M9.5 6.5L13.5 2.5M6.5 9.5L2.5 13.5"/></svg>',
  pin: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9.8 2.6l3.6 3.6-1.5 1.5-.8-.3-2.4 2.4.4 2.1-1.1 1.1-2.5-2.5-2.8 2.8-.7-.7 2.8-2.8-2.5-2.5 1.1-1.1 2.1.4 2.4-2.4-.3-.8 1.5-1.5z"/></svg>',
  pinFill: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M9.8 2.6l3.6 3.6-1.5 1.5-.8-.3-2.4 2.4.4 2.1-1.1 1.1-2.5-2.5-2.8 2.8-.7-.7 2.8-2.8-2.5-2.5 1.1-1.1 2.1.4 2.4-2.4-.3-.8 1.5-1.5z"/></svg>',
  restore: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5.5h6.5a3.5 3.5 0 1 1 0 7H6"/><path d="M5.5 3L3 5.5 5.5 8"/></svg>',
  download: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5v7.5M5.2 7.4L8 10.2l2.8-2.8M3 12.8h10"/></svg>',
  code: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5"/></svg>',
  refresh: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M13.2 8a5.2 5.2 0 1 1-1.3-3.4M13.2 2.6v2.6h-2.6"/></svg>',
}
