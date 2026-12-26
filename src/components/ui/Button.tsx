import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '../../lib/utils'

export const buttonVariants = cva(
  'group/btn relative inline-flex select-none items-center justify-center gap-2.5 rounded-full font-medium transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-40',
  {
    variants: {
      variant: {
        primary:
          'bg-starlight text-void hover:bg-solar-bright hover:shadow-[0_0_45px_-8px_rgba(231,201,154,0.55)]',
        outline:
          'border border-starlight/20 text-starlight hover:border-starlight/45 hover:bg-starlight/[0.06]',
        glass:
          'glass text-starlight hover:border-starlight/25 hover:bg-starlight/[0.07]',
        ghost: 'text-mist hover:text-starlight',
        solar: 'bg-solar text-void hover:bg-solar-bright',
      },
      size: {
        sm: 'h-9 px-4 text-[0.72rem] tracking-[0.06em] uppercase',
        md: 'h-11 px-6 text-[0.82rem]',
        lg: 'h-[3.35rem] px-8 text-[0.9rem]',
        icon: 'size-11 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

export type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants>

export function Button({
  className,
  variant,
  size,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
