import { CtaSection } from '../components/sections/cta-section'
import { FaqSection } from '../components/sections/faq-section'
import { FeatureSection } from '../components/sections/feature-section'
import { Footer } from '../components/sections/footer'
import { Hero } from '../components/sections/hero'
import { ScrollToTop } from '../components/ui/scroll-to-top'
import { features } from '../data/content'

export function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <Hero />
        {features.map((feature) => (
          <FeatureSection key={feature.title} {...feature} />
        ))}
        <CtaSection />
        <FaqSection />
        <Footer />
      </main>
      <ScrollToTop />
    </div>
  )
}
