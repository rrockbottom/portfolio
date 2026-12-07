import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  className?: string
  align?: 'split' | 'center'
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
  align = 'split',
}: SectionHeadingProps) {
  return (
    <div className={cn('mb-12 sm:mb-16 lg:mb-20', className)}>
      <div className={cn('flex items-center gap-3', align === 'center' && 'justify-center')}>
        <span className="eyebrow text-brand">({index})</span>
        <span className="h-px w-8 bg-white/15" aria-hidden="true" />
        <span className="eyebrow text-white/60">{eyebrow}</span>
      </div>

      <div
        className={cn(
          'mt-6',
          align === 'split'
            ? 'grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16'
            : 'mx-auto max-w-3xl text-center',
        )}
      >
        <h2 className="text-[clamp(2.15rem,4.6vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white">
          {title}
        </h2>
        {description ? (
          <p
            className={cn(
              'max-w-md text-[15px] leading-[1.75] text-muted',
              align === 'split' ? 'lg:justify-self-end' : 'mx-auto mt-5 text-center',
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  )
}
