import { Button, buttonVariants } from './button/index.js'
import { Input, PasswordInput, InputGroup } from './input/index.js'
import { Textarea } from './textarea/index.js'
import { InputNumber } from './number-field/index.js'
import { Select, SelectOption, SelectOptGroup } from './select/index.js'
import { AutoComplete } from './combobox/index.js'
import { Badge, badgeVariants } from './badge/index.js'
import { Alert } from './alert/index.js'
import { Progress } from './progress/index.js'
import { Checkbox } from './checkbox/index.js'
import { RadioGroup, RadioGroupButton } from './radio-group/index.js'
import { Switch } from './switch/index.js'
import { DropdownPopover } from './dropdown-menu/index.js'
import { ConfirmHost, uiConfirm } from './alert-dialog/index.js'
import { Form, FormItem } from './form/index.js'
import { Spin } from './spinner/index.js'
import { UploadDragger } from './upload/index.js'
import { DataTable } from './table/index.js'
import { Tooltip, TooltipProvider } from './tooltip/index.js'
import { Tabs, TabsList, TabsTrigger } from './tabs/index.js'
import { Separator } from './separator/index.js'

export {
  Button,
  buttonVariants,
  Input,
  PasswordInput,
  InputGroup,
  Textarea,
  InputNumber,
  Select,
  SelectOption,
  SelectOptGroup,
  AutoComplete,
  Badge,
  badgeVariants,
  Alert,
  Progress,
  Checkbox,
  RadioGroup,
  RadioGroupButton,
  Switch,
  DropdownPopover,
  ConfirmHost,
  uiConfirm,
  Form,
  FormItem,
  Spin,
  UploadDragger,
  DataTable,
  Tooltip,
  TooltipProvider,
  Tabs,
  TabsList,
  TabsTrigger,
  Separator,
}

export function registerShadcnUi(app) {
  app.component('ui-button', Button)
  app.component('ui-input', Input)
  app.component('ui-input-password', PasswordInput)
  app.component('ui-input-group', InputGroup)
  app.component('ui-textarea', Textarea)
  app.component('ui-input-number', InputNumber)
  app.component('ui-select', Select)
  app.component('ui-select-option', SelectOption)
  app.component('ui-select-opt-group', SelectOptGroup)
  app.component('ui-auto-complete', AutoComplete)
  app.component('ui-badge', Badge)
  app.component('ui-alert', Alert)
  app.component('ui-progress', Progress)
  app.component('ui-checkbox', Checkbox)
  app.component('ui-radio-group', RadioGroup)
  app.component('ui-radio-button', RadioGroupButton)
  app.component('ui-switch', Switch)
  app.component('ui-dropdown', DropdownPopover)
  app.component('ui-confirm-host', ConfirmHost)
  app.component('ui-form', Form)
  app.component('ui-form-item', FormItem)
  app.component('ui-spin', Spin)
  app.component('ui-upload-dragger', UploadDragger)
  app.component('ui-table', DataTable)
  app.component('ui-tooltip-provider', TooltipProvider)
  app.component('ui-tooltip', Tooltip)
  app.component('ui-tabs', Tabs)
  app.component('ui-tabs-list', TabsList)
  app.component('ui-tabs-trigger', TabsTrigger)
  app.component('ui-separator', Separator)
}
