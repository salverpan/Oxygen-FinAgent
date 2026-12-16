import { computed } from 'vue/dist/vue.esm-bundler.js'

export const SparkLine = {
  props: {
    values: { type: Array, default: () => [] },
    up: { type: Boolean, default: true },
  },
  computed: {
    points() {
      const arr = (this.values || []).map(Number).filter(Number.isFinite)
      if (arr.length < 2) return ''
      const min = Math.min(...arr)
      const max = Math.max(...arr)
      const span = max - min || 1
      return arr.map((v, i) => {
        const x = ((i / (arr.length - 1)) * 54 + 1).toFixed(1)
        const y = (16 - ((v - min) / span) * 14).toFixed(1)
        return `${x},${y}`
      }).join(' ')
    },
    stroke() {
      return this.up ? 'var(--up, #10b981)' : 'var(--down, #ef4444)'
    },
  },
  template: `
    <svg viewBox="0 0 56 18" style="width:56px;height:18px;flex:none;display:block">
      <polyline v-if="points" :points="points" fill="none" :stroke="stroke" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `,
}

// All K-line rendering now uses the unified SuperChart engine (TradingViewWorkbench).

