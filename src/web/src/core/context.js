import { inject } from 'vue/dist/vue.esm-bundler.js'

export const O2_CTX_KEY = Symbol('o2-app-context')

export function useO2Context() {
  const ctx = inject(O2_CTX_KEY)
  if (!ctx) {
    throw new Error('[O2] useO2Context() called outside root App provider')
  }
  return ctx
}
