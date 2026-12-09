export const O2Empty = {
  props: { description: { type: String, default: '暂无数据' } },
  template: `
    <div class="o2-empty">
      <div class="o2-empty-art" aria-hidden="true">
        <svg viewBox="0 0 88 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="14" y="14" width="60" height="40" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-opacity="0.16" stroke-width="1.5"/>
          <path d="M26 26h24M26 34h36M26 42h18" stroke="currentColor" stroke-opacity="0.24" stroke-width="2" stroke-linecap="round"/>
          <circle cx="66" cy="18" r="10" fill="var(--background, #fff)" stroke="var(--primary, #2563eb)" stroke-opacity="0.45" stroke-width="1.5"/>
          <path d="M63 18h6M66 15v6" stroke="var(--primary, #2563eb)" stroke-opacity="0.65" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="o2-empty-desc">{{ description }}</div>
    </div>
  `,
}

