import { HeroLogo } from '../sections/hero-logo'

type MobileHeaderProps = {
  onMenuOpen: () => void
  onFilterOpen: () => void
}

function MobileMenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7H24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 12H24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 17H24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function MobileHeader({ onMenuOpen, onFilterOpen }: MobileHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-dashboard-sidebar lg:hidden">
      <div className="flex h-[56px] items-center justify-between gap-3 px-4 md:h-[60px] md:px-6">
        <a href="/" className="flex shrink-0 items-center">
          <HeroLogo className="h-[38px] w-auto object-contain md:h-[42px]" />
        </a>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-full bg-dashboard-gold px-4 py-2 text-[12px] font-bold leading-none text-dashboard-sidebar transition-opacity hover:opacity-90 md:px-5 md:text-[13px]"
          >
            Get Premium
          </button>

          <button
            type="button"
            onClick={onMenuOpen}
            className="flex size-10 shrink-0 items-center justify-center text-white transition-colors hover:opacity-80"
            aria-label="Open menu"
          >
            <MobileMenuIcon />
          </button>
        </div>
      </div>

      <div className="bg-dashboard-bg px-4 pb-0 pt-3 md:px-6 md:pt-4">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-lg bg-dashboard-sidebar px-3.5 py-2 text-[12px] font-bold text-white transition-opacity hover:opacity-90 md:px-4 md:text-[13px]"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back
          </button>

          <button
            type="button"
            onClick={onFilterOpen}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-light bg-white px-3.5 py-2 text-[12px] font-semibold text-card-text shadow-sm transition-colors hover:border-border-light-hover md:text-[13px]"
            aria-label="Open filters"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M4 6H20M7 12H17M10 18H14"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Filter
          </button>
        </div>

        <p className="mt-3 text-[17px] font-medium text-ink md:mt-3.5 md:text-lg">Welcome Bungie</p>
        <h1 className="mt-1 text-[28px] font-bold leading-tight tracking-tight text-ink md:text-[32px]">
          Job Applicants
        </h1>
      </div>
    </header>
  )
}
