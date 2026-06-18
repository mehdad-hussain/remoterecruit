import { AnimateOnScroll } from '../ui/animate-on-scroll'
import { HeroNav } from './hero-nav'

function HeroBackgroundDecorations() {
  return (
    <>
      {/* large soft circle — top left */}
      <div
        className="pointer-events-none absolute top-[-367px] -left-26 size-[524px] rounded-full bg-white/12 md:-left-4"
        aria-hidden="true"
      />
      {/* large soft circle — lower right */}
      <div
        className="pointer-events-none absolute top-[372px] left-[44%] size-[524px] rounded-full bg-white/22"
        aria-hidden="true"
      />
    </>
  )
}

export function Hero() {
  return (
    <section className="relative min-h-[560px] w-full overflow-hidden bg-white md:min-h-[704px]">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg__rim" />
        <div className="hero-bg__fill">
          <HeroBackgroundDecorations />
        </div>
      </div>

      <HeroNav />

      <div className="relative mx-auto w-full max-w-[1440px]">
        <div className="relative z-10 mx-auto max-w-[1040px] px-5 pt-2 pb-28 text-center text-white md:px-0 md:pt-[117px] md:pb-32">
          <AnimateOnScroll>
            <h1 className="text-[32px] leading-tight font-bold tracking-tight md:text-[53px] md:leading-[68px]">
              RemoteRecruit&apos;s Difference
            </h1>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.15}>
            <p className="mx-auto mt-5 max-w-[800px] text-base leading-6 font-medium opacity-80 md:mt-4 lg:text-[20px] md:leading-8">
              RemoteRecruit is connecting the world with an easy-to-use platform that lets
              full-time, part-time, and freelance workers showcase their talents to businesses that
              need them. With no paywalls, no fees, and no barriers, there&apos;s nothing but you,
              your talents, and the next step in your career.
            </p>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
