import { cn } from '../../lib/utils'

export function BrandMark({ className, wordmark = true }: { className?: string; wordmark?: boolean }) {
  return (
    <span className={cn('inline-flex select-none items-center gap-2.5', className)}>
      <span
        className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] bg-brand text-[17px] font-bold leading-none text-ink shadow-[0_6px_20px_-8px_rgba(255,106,26,0.7)]"
        aria-hidden="true"
      >
        R
      </span>
      {wordmark ? (
        <span className="font-display text-[16px] font-bold leading-none tracking-[0.01em] text-white">
          ROCKBOTTOM
          <span className="ml-0.5 align-super text-[8px] font-medium text-brand">®</span>
        </span>
      ) : null}
    </span>
  )
}
