import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'

const base =
  'group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[13.5px] font-semibold leading-none tracking-[-0.01em] transition-all duration-300 disabled:pointer-events-none disabled:opacity-60'

const variants: Record<Variant, string> = {
  primary:
    'bg-brand text-ink shadow-[0_10px_40px_-12px_rgba(255,106,26,0.55)] hover:-translate-y-0.5 hover:bg-brand-light hover:shadow-[0_16px_44px_-12px_rgba(255,106,26,0.65)]',
  secondary:
    'border border-white/15 bg-white/[0.02] text-white hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.06]',
  ghost: 'px-0 py-0 text-white/80 hover:text-brand',
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode
  variant?: Variant
}

export function ButtonLink({ children, variant = 'primary', className, ...props }: ButtonLinkProps) {
  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      {children}
    </a>
  )
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: Variant
}

export function Button({ children, variant = 'primary', className, ...props }: ButtonProps) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  )
}
