import { i18nStore } from '../i18n.js'

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function buildSvgPolyline(values, width, height, color, fillRgba) {
  const clean = (values || []).map((v) => Number(v)).filter((v) => Number.isFinite(v))
  if (clean.length < 2) return ''
  const minV = Math.min(...clean)
  const maxV = Math.max(...clean)
  const span = maxV - minV || 1
  const pad = 10
  const w = width - pad * 2
  const h = height - pad * 2
  const pts = clean.map((v, i) => {
    const x = (pad + (i / (clean.length - 1)) * w).toFixed(1)
    const y = (pad + (1 - (v - minV) / span) * h).toFixed(1)
    return `${x},${y}`
  })
  const poly = pts.join(' ')
  const area = `${pad},${height - pad} ${poly} ${width - pad},${height - pad}`
  return `
    <svg viewBox="0 0 ${width} ${height}" style="width:100%;height:${height}px;display:block">
      ${fillRgba ? `<polygon points="${area}" fill="${fillRgba}" />` : ''}
      <polyline points="${poly}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round" />
    </svg>
  `
}

export function downloadTearsheetHtml(job, colorScheme = 'cn') {
  if (!job || !job.result || !job.result.kpis) return
  const r = job.result
  const k = r.kpis
  const m = r.meta || {}
  const dates = (r.series && r.series.dates) || []
  const upCol = colorScheme === 'cn' ? '#d92d20' : '#0f9d58'
  const dnCol = colorScheme === 'cn' ? '#0f9d58' : '#d92d20'
  const cls = (v) => (Number(v) > 0 ? upCol : Number(v) < 0 ? dnCol : '#1d1d1f')
  const sign = (v, suf = '%') => (v == null ? '-' : `${Number(v) > 0 ? '+' : ''}${Number(v).toFixed(2)}${suf}`)

  const navSvg = buildSvgPolyline(r.series && r.series.nav, 880, 210, '#007aff', 'rgba(0,122,255,0.10)')
  const ddSvg = buildSvgPolyline(r.series && r.series.drawdown, 880, 110, dnCol, 'rgba(217,45,32,0.08)')

  const monthlyHtml = (r.monthly_returns || []).map((row) => `
    <tr>
      <td><b>${row.year}</b></td>
      ${(row.months || []).map((v) => `<td style="color:${v == null ? '#86868b' : cls(v)}">${v == null ? '-' : v.toFixed(1)}</td>`).join('')}
      <td style="color:${cls(row.ytd)};font-weight:600">${sign(row.ytd, '%')}</td>
    </tr>
  `).join('')

  const tradesHtml = (r.trades || []).slice(-80).reverse().map((tr) => `
    <tr>
      <td>${esc(tr.name)} <span style="color:#86868b">${esc(tr.symbol)}</span></td>
      <td>${esc(tr.entry_date)}</td>
      <td>${esc(tr.exit_date)}</td>
      <td class="r">${tr.entry_price}</td>
      <td class="r">${tr.exit_price}</td>
      <td class="r" style="color:${cls(tr.pnl)}">${sign(tr.pnl, '')}</td>
      <td class="r" style="color:${cls(tr.return_pct)};font-weight:600">${sign(tr.return_pct, '%')}</td>
      <td class="r">${tr.holding_days}d</td>
    </tr>
  `).join('')

  const isEn = i18nStore.lang !== 'zh'
  const monthsHdr = isEn
    ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((x) => `<th>${x}</th>`).join('')
    : Array.from({ length: 12 }, (_, i) => `<th>${i + 1}月</th>`).join('')

  const html = `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'zh-CN'}">
<head>
<meta charset="utf-8" />
<title>${esc(m.strategy_label || job.title)}</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Inter", "PingFang SC", "Microsoft YaHei", sans-serif; background:#f5f5f7; color:#1d1d1f; margin:0; padding:32px 20px; font-variant-numeric: tabular-nums; }
  .wrap { max-width: 960px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
  .card { background: #fff; border-radius: 12px; border: 1px solid rgba(0,0,0,0.08); padding: 18px 20px; }
  h1 { font-size: 20px; margin: 0 0 4px; font-weight: 600; }
  .sub { font-size: 12.5px; color: #6e6e73; }
  .kpis { display: grid; grid-template-columns: repeat(6, 1fr); gap: 12px; margin-top: 14px; padding-top: 14px; border-top: 1px solid rgba(0,0,0,0.07); }
  .kpi span { font-size: 11px; color: #6e6e73; display: block; }
  .kpi b { font-size: 17px; font-weight: 600; }
  h2 { font-size: 13.5px; margin: 0 0 10px; font-weight: 600; color: #1d1d1f; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; }
  th { text-align: left; color: #6e6e73; font-weight: 500; padding: 6px 8px; border-bottom: 1px solid rgba(0,0,0,0.1); }
  td { padding: 6px 8px; border-bottom: 1px solid rgba(0,0,0,0.06); }
  .r { text-align: right; }
</style>
</head>
<body>
<div class="wrap">
  <div class="card">
    <h1>${esc(m.strategy_label || job.title)}</h1>
    <div class="sub">${esc(dates[0] || '')} ~ ${esc(dates[dates.length - 1] || '')} · ${dates.length} ${isEn ? 'Trading Days' : '交易日'} · ${isEn ? 'Benchmark' : '基准'} ${esc(m.benchmark || '-')} · ${esc(r.engine || '')}</div>
    <div class="kpis">
      <div class="kpi"><span>${isEn ? 'Total Return' : '累计收益'}</span><b style="color:${cls(k.total_return)}">${sign(k.total_return)}</b></div>
      <div class="kpi"><span>${isEn ? 'Annual Return' : '年化收益'}</span><b style="color:${cls(k.annual_return)}">${sign(k.annual_return)}</b></div>
      <div class="kpi"><span>${isEn ? 'Excess Annual' : '超额年化'}</span><b style="color:${cls(k.excess_annual)}">${sign(k.excess_annual)}</b></div>
      <div class="kpi"><span>${isEn ? 'Sharpe Ratio' : '夏普比率'}</span><b>${k.sharpe}</b></div>
      <div class="kpi"><span>${isEn ? 'Max Drawdown' : '最大回撤'}</span><b style="color:${dnCol}">${k.max_drawdown}%</b></div>
      <div class="kpi"><span>${isEn ? 'Win Rate / PF' : '胜率 / 盈亏比'}</span><b>${k.win_rate}% / ${k.profit_factor}</b></div>
    </div>
  </div>
  <div class="card">
    <h2>${isEn ? 'Strategy Equity Curve' : '策略净值'}</h2>
    ${navSvg}
    <h2 style="margin-top:12px">${isEn ? 'Underwater Drawdown' : '水下回撤'}</h2>
    ${ddSvg}
  </div>
  <div class="card">
    <h2>${isEn ? 'Monthly Returns %' : '月度收益 %'}</h2>
    <table>
      <thead><tr><th>${isEn ? 'Year' : '年份'}</th>${monthsHdr}<th>${isEn ? 'YTD' : '全年'}</th></tr></thead>
      <tbody>${monthlyHtml}</tbody>
    </table>
  </div>
  <div class="card">
    <h2>${isEn ? 'Recent Trades' : '近期成交明细'}</h2>
    <table>
      <thead><tr><th>${isEn ? 'Symbol' : '标的'}</th><th>${isEn ? 'Entry' : '买入日'}</th><th>${isEn ? 'Exit' : '卖出日'}</th><th class="r">${isEn ? 'Entry Px' : '买价'}</th><th class="r">${isEn ? 'Exit Px' : '卖价'}</th><th class="r">${isEn ? 'PnL' : '盈亏'}</th><th class="r">${isEn ? 'Return' : '收益率'}</th><th class="r">${isEn ? 'Hold' : '持仓'}</th></tr></thead>
      <tbody>${tradesHtml}</tbody>
    </table>
  </div>
</div>
</body>
</html>`

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `tearsheet-${(m.symbol || m.universe || 'backtest').replace(/[^a-zA-Z0-9._-]/g, '_')}-${dates[dates.length - 1] || 'report'}.html`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}
