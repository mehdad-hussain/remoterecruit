import { useState } from 'react'
import { HeroLogo } from './hero-logo'

export function HeroNav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="relative z-20 w-full">
      <div className="flex h-[108px] w-full items-center justify-between px-5 md:px-12 lg:px-[51px]">
        <a href="/" className="flex items-center">
          <HeroLogo />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          <button
            type="button"
            className="text-sm font-semibold tracking-wide text-hero-text transition-colors hover:text-white"
          >
            Sign In
          </button>
          <button
            type="button"
            className="rounded-2xl bg-sky/90 px-6 py-3 text-sm font-semibold tracking-wide text-hero-text transition-colors hover:bg-sky"
          >
            Sign Up
          </button>
        </nav>

        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-lg text-white md:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {menuOpen ? (
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-white/10 bg-navy/95 px-5 py-4 backdrop-blur-md md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            <button type="button" className="py-2 text-left text-sm font-semibold text-hero-text">
              Sign In
            </button>
            <button
              type="button"
              className="rounded-2xl bg-sky/90 px-6 py-3 text-sm font-semibold text-hero-text"
            >
              Sign Up
            </button>
          </div>
        </nav>
      )}
    </div>
  )
}
