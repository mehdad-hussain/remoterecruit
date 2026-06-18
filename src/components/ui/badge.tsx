import type { ReactNode } from 'react'

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-[18px] bg-sky-light px-5 py-2.5 text-xs font-semibold tracking-wide text-ink/80">
      {children}
    </span>
  )
}
