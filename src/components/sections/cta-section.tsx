import { Link } from 'react-router-dom'
import ctaDashboardPreview from '../../assets/cta/job-dashboard-preview.webp'
import { AnimateOnScroll } from '../ui/animate-on-scroll'
import { LazyImage } from '../ui/lazy-image'

function CtaButton() {
  return (
    <Link
      to="/job-applicants"
      className="mt-8 inline-flex h-[64px] w-full max-w-[340px] cursor-pointer items-center gap-4 rounded-full bg-sky/38 py-2.5 pr-8 pl-2.5 shadow-brand-md backdrop-blur-sm transition-opacity hover:opacity-90"
    >
      <span className="flex size-[50px] shrink-0 items-center justify-center rounded-full bg-sky text-white shadow-cta-button">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 12H19M19 12L13 6M19 12L13 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-lg font-semibold text-navy">Get Started</span>
    </Link>
  )
}

function CtaContent() {
  return (
    <>
      <p className="text-base font-semibold tracking-wide text-navy">Are you ready?</p>
      <h2 className="mt-3 text-3xl leading-tight font-bold text-ink md:text-[44px] md:leading-[57px]">
        Help is only a few clicks away!
      </h2>
      <p className="mt-5 max-w-[420px] text-lg leading-8 text-subtle">
        Click Below to get set up super quickly and find help now!
      </p>
      <CtaButton />
    </>
  )
}

function CtaBackgroundDecorations() {
  return (
    <>
      {/* large soft circle — top right */}
      <div
        className="pointer-events-none absolute -top-46 right-[-50%] size-[360px] rounded-full bg-white/28 lg:-right-40"
        aria-hidden="true"
      />
      {/* large soft circle — top left */}
      <div
        className="pointer-events-none absolute -top-36 -left-54 size-[360px] rounded-full bg-white/28 lg:-left-40"
        aria-hidden="true"
      />
      {/* large soft circle — bottom left behind dashboard */}
      <div
        className="pointer-events-none absolute -bottom-40 left-[-6%] size-[460px] rounded-full bg-white/22 lg:left-[24%]"
        aria-hidden="true"
      />
      {/* lavender glow behind heading */}
      <div
        className="pointer-events-none absolute top-1/2 right-[14%] size-[420px] -translate-y-1/2 rounded-full bg-cta-accent/14 blur-[90px] lg:right-[20%]"
        aria-hidden="true"
      />
      {/* yellow sun — desktop only (mobile/tablet sun rides on the card) */}
      <div
        className="pointer-events-none absolute top-5 left-[16%] z-20 hidden size-11 rounded-full cta-sun-decoration shadow-cta-sun lg:block"
        aria-hidden="true"
      />
      {/* blue sphere — desktop accent below button */}
      <div
        className="pointer-events-none absolute bottom-16 hidden size-12 rounded-full cta-sphere-decoration shadow-cta-sphere lg:left-[85%] lg:mt-6 lg:block"
        aria-hidden="true"
      />
    </>
  )
}

export function CtaSection() {
  return (
    <section className="relative w-full overflow-x-clip cta-section-bg lg:min-h-[600px]">
      <CtaBackgroundDecorations />

      {/* text + button — on top for mobile/tablet, right-hand column on desktop */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] justify-start px-5 pt-14 md:px-8 lg:min-h-[600px] lg:items-center lg:justify-end lg:px-[186px] lg:pt-0">
        <div className="relative w-full max-w-[451px] lg:py-[88px]">
          <AnimateOnScroll direction="up">
            <CtaContent />
          </AnimateOnScroll>
        </div>
      </div>

      {/* dashboard card — below on mobile/tablet */}
      <div className="relative z-10 mt-12 ml-[-6%] w-[112%] max-w-[680px] lg:absolute lg:inset-y-0 lg:left-0 lg:mt-0 lg:ml-0 lg:flex lg:w-[min(56vw,760px)] lg:max-w-none lg:items-end">
        <div className="relative w-full">
          <LazyImage
            src={ctaDashboardPreview}
            alt="RemoteRecruit job-search dashboard"
            width={680}
            height={480}
            loading="lazy"
            className="block h-auto w-full max-w-none drop-shadow-brand-drop"
          />
        </div>
      </div>
    </section>
  )
}
