import type { ReactNode } from 'react'
import footerLogotype from '../../assets/footer/logotype.svg'
import footerRrMonogram from '../../assets/footer/rr-monogram.svg'
import socialFacebookIcon from '../../assets/footer/social-facebook.svg'
import socialInstagramIcon from '../../assets/footer/social-instagram.svg'
import socialLinkedinIcon from '../../assets/footer/social-linkedin.svg'
import socialSnapchatIcon from '../../assets/footer/social-snapchat.svg'
import socialTwitterIcon from '../../assets/footer/social-twitter.svg'
import socialXIcon from '../../assets/footer/social-x.svg'
import premiumPearlBadge from '../../assets/icons/premium-pearl-badge.png'
import pricingFeatureExcluded from '../../assets/icons/pricing-feature-excluded.svg'
import pricingFeatureIncluded from '../../assets/icons/pricing-feature-included.svg'
import { freePlanFeatures, premiumPlanFeatures } from '../../data/content'
import { AnimateOnScroll } from '../ui/animate-on-scroll'
import { LazyImage } from '../ui/lazy-image'

function FooterBackgroundDecorations() {
  return (
    <>
      {/* soft circle — top right */}
      <div
        className="pointer-events-none absolute left-[calc(100%-98px)] top-[15%] size-70 lg:size-[524px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/7"
        aria-hidden="true"
      />
      {/* soft circle — bottom left */}
      <div
        className="pointer-events-none absolute left-60 top-[140%] size-110 lg:size-[524px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.035]"
        aria-hidden="true"
      />
    </>
  )
}

const socialLinks = [
  { label: 'Facebook', icon: socialFacebookIcon },
  { label: 'Instagram', icon: socialInstagramIcon },
  { label: 'X', icon: socialXIcon },
  { label: 'Twitter', icon: socialTwitterIcon },
  { label: 'LinkedIn', icon: socialLinkedinIcon },
  { label: 'Snapchat', icon: socialSnapchatIcon },
]

function SocialButton({ label, icon }: { label: string; icon: string }) {
  return (
    <a
      href="/"
      aria-label={label}
      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/25 ring-1 ring-white/40 transition-colors hover:bg-white/35"
    >
      <LazyImage src={icon} alt="" aria-hidden="true" className="size-[18px]" />
    </a>
  )
}

function FeatureLine({ label, included = true }: { label: string; included?: boolean }) {
  return (
    <li className="flex items-center gap-3">
      <LazyImage
        src={included ? pricingFeatureIncluded : pricingFeatureExcluded}
        alt=""
        aria-hidden="true"
        className="size-6 shrink-0"
      />
      <span className={`text-base leading-6 ${included ? 'text-card-text' : 'text-muted'}`}>
        {label}
      </span>
    </li>
  )
}

function PricingCard({
  children,
  className = '',
  shadow = 'default',
}: {
  children: ReactNode
  className?: string
  shadow?: 'default' | 'premium'
}) {
  const shadowClass =
    shadow === 'premium' ? 'shadow-pricing-premium' : 'shadow-pricing-default'

  return (
    <article
      className={`relative overflow-visible rounded-[34px] border border-lavender bg-white p-8 ${shadowClass} ${className}`}
    >
      {children}
    </article>
  )
}

function PremiumBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-sky-light py-0.75 pr-3.5 pl-1 shadow-brand-sm">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white">
        <LazyImage
          src={premiumPearlBadge}
          alt=""
          aria-hidden="true"
          className="size-5 object-contain"
        />
      </span>
      <span className="text-sm font-semibold text-ink">Premium</span>
    </span>
  )
}

function PremiumPriceBox() {
  return (
    <div className="relative h-[175px] w-[150px] shrink-0 overflow-visible">
      <div className="absolute -top-3 left-1/2 z-10 -translate-x-1/2">
        <PremiumBadge />
      </div>
      <div className="flex h-full w-full flex-col items-center justify-center rounded-[31px] bg-detail pb-4 pt-6">
        <span className="bg-linear-to-br from-sky to-navy bg-clip-text text-[32px] leading-tight font-semibold text-transparent">
          $79.99
        </span>
        <span className="mt-1 text-[20px] font-medium text-muted drop-shadow-text-subtle">
          Per Month
        </span>
      </div>
    </div>
  )
}

function PriceBox({
  title,
  subtitle,
  gradient = false,
}: {
  title: string
  subtitle: string
  gradient?: boolean
}) {
  return (
    <div className="flex h-[175px] w-[150px] shrink-0 flex-col items-center justify-center rounded-[31px] bg-detail">
      <span
        className={
          gradient
            ? 'bg-linear-to-br from-sky to-navy bg-clip-text text-[32px] leading-tight font-semibold text-transparent'
            : 'text-[32px] leading-tight font-semibold text-navy'
        }
      >
        {title}
      </span>
      <span className="text-base text-card-text">{subtitle}</span>
    </div>
  )
}

export function Footer() {
  return (
    <section aria-labelledby="pricing-heading" className="overflow-x-clip bg-white">
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 md:px-8 lg:px-[200px]">
        <AnimateOnScroll>
          <h2
            id="pricing-heading"
            className="pt-16 text-center text-3xl font-semibold text-ink md:pt-20 md:text-[40px] md:leading-[52px] lg:pt-[84px]"
          >
            Help Is One Click Away
          </h2>
        </AnimateOnScroll>

        <div className="mt-10 grid gap-6 overflow-visible pb-4 lg:mt-14 lg:grid-cols-2 lg:gap-8">
          <AnimateOnScroll delay={0.1} className="h-full">
            <PricingCard>
              <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
                <PriceBox title="Free" subtitle="Basic" />
                <ul className="flex w-full min-w-0 flex-1 flex-col gap-4">
                  {freePlanFeatures.map((feature) => (
                    <FeatureLine
                      key={feature.label}
                      label={feature.label}
                      included={feature.included}
                    />
                  ))}
                </ul>
              </div>
              <button
                type="button"
                className="mt-8 w-full cursor-pointer rounded-3xl border-2 border-sky bg-white py-[18px] text-lg font-semibold text-navy transition-opacity hover:opacity-90"
              >
                Get Started
              </button>
            </PricingCard>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.2} className="h-full">
            <PricingCard shadow="premium">
              <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-center">
                <PremiumPriceBox />
                <ul className="flex w-full min-w-0 flex-1 flex-col gap-4">
                  {premiumPlanFeatures.map((label) => (
                    <FeatureLine key={label} label={label} />
                  ))}
                </ul>
              </div>

              <button
                type="button"
                className="mt-11 w-full cursor-pointer rounded-3xl bg-linear-to-r from-sky to-navy py-[18px] text-lg font-semibold text-white shadow-brand-lg transition-opacity hover:opacity-90"
              >
                Get Started
              </button>
            </PricingCard>
          </AnimateOnScroll>
        </div>
      </div>

      <div className="relative z-0 mt-8 overflow-visible lg:-mt-68">
        <div className="footer-bg" aria-hidden="true">
          <div className="footer-bg__rim" />
          <div className="footer-bg__fill">
            <FooterBackgroundDecorations />
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pt-36 pb-12 md:px-8 md:pt-58 lg:px-[200px] lg:pt-[280px]">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <LazyImage
              src={footerLogotype}
              alt="Remote Recruit"
              className="h-[74px] w-[184px] shrink-0"
            />

            <div className="flex flex-wrap items-center gap-2.5 lg:gap-[10px]">
              {socialLinks.map((link) => (
                <SocialButton key={link.label} {...link} />
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-footer-border/50 pt-7 pb-9">
          <LazyImage
            src={footerRrMonogram}
            alt="Remote Recruit monogram"
            className="mx-auto h-8 w-10"
          />
        </div>
      </div>
    </section>
  )
}
