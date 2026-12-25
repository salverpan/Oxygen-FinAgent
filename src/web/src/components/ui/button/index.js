import { cva } from 'class-variance-authority'
export { default as Button } from './Button.vue'

export const buttonVariants = cva(
  'ui-btn inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md text-[13px] font-medium leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer select-none',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:opacity-92 border border-transparent shadow-2xs',
        destructive: 'bg-destructive/10 text-destructive border border-destructive/30 hover:bg-destructive hover:text-destructive-foreground',
        'destructive-solid': 'bg-destructive text-destructive-foreground hover:opacity-92 border border-transparent shadow-2xs',
        outline: 'border border-input bg-card text-foreground hover:bg-accent hover:text-accent-foreground',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-transparent',
        ghost: 'hover:bg-accent hover:text-accent-foreground border border-transparent bg-transparent text-foreground',
        link: 'text-primary underline-offset-4 hover:underline border border-transparent bg-transparent',
      },
      size: {
        default: 'h-8 px-3',
        sm: 'h-7 px-2.5 text-xs',
        lg: 'h-9 px-4 text-sm',
        icon: 'h-8 w-8 p-0',
      },
    },
    defaultVariants: {
      variant: 'outline',
      size: 'default',
    },
  },
)
