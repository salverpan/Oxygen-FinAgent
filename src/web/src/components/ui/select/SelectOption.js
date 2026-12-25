import { defineComponent } from 'vue'

export const SelectOption = defineComponent({
  name: 'UiSelectOption',
  __isUiSelectOption: true,
  props: {
    value: { type: [String, Number, Boolean], default: '' },
    label: { type: String, default: undefined },
    disabled: { type: Boolean, default: false },
  },
  setup(_, { slots }) {
    return () => (slots.default ? slots.default() : null)
  },
})

export const SelectOptGroup = defineComponent({
  name: 'UiSelectOptGroup',
  __isUiSelectOptGroup: true,
  props: {
    label: { type: String, default: '' },
  },
  setup(_, { slots }) {
    return () => (slots.default ? slots.default() : null)
  },
})
