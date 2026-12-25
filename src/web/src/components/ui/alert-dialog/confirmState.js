import { reactive } from 'vue'

export const confirmState = reactive({
  open: false,
  title: '',
  content: '',
  okText: '确定',
  cancelText: '取消',
  okType: 'primary',
  loading: false,
  onOk: null,
  onCancel: null,
})

export function uiConfirm(opts = {}) {
  confirmState.title = opts.title || '确认操作'
  confirmState.content = opts.content || ''
  confirmState.okText = opts.okText || '确定'
  confirmState.cancelText = opts.cancelText || '取消'
  confirmState.okType = opts.okType || (opts.danger ? 'danger' : 'primary')
  confirmState.loading = false
  confirmState.onOk = typeof opts.onOk === 'function' ? opts.onOk : null
  confirmState.onCancel = typeof opts.onCancel === 'function' ? opts.onCancel : null
  confirmState.open = true
}
