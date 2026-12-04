import { Link } from 'react-router'

import { cn } from '../../lib/cn'

function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'relative flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-primary text-on-primary shadow-soft',
        className,
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-[19px]">
        <path
          d="M11.1 7.75C9.35 6.6 7.3 6.15 4.9 6.15c-.33 0-.66.01-.99.03v10.6c2.4-.05 4.4.4 6.2 1.57V7.75Z"
          fill="currentColor"
        />
        <path
          d="M12.9 7.75c1.75-1.15 3.8-1.6 6.2-1.6.33 0 .66.01.99.03v10.6c-2.4-.05-4.4.4-6.2 1.57V7.75Z"
          fill="currentColor"
          opacity="0.78"
        />
      </svg>
    </span>
  )
}

export function Logo({ compact = false, to = '/app', className }: { compact?: boolean; to?: string; className?: string }) {
  return (
    <Link to={to} className={cn('inline-flex items-center gap-2.5', className)} aria-label="AI Study Buddy home">
      <LogoMark />
      {compact ? null : (
        <span className="flex flex-col leading-none">
          <span className="text-[14.5px] font-semibold tracking-[-0.02em] text-ink">AI Study Buddy</span>
          <span className="mt-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted">Learn smarter</span>
        </span>
      )}
    </Link>
  )
}
