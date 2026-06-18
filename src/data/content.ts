import featureFeeFree from '../assets/features/feature-fee-free.webp'
import featureGlobalReach from '../assets/features/feature-global-reach.webp'
import featureShowcase from '../assets/features/feature-showcase.webp'

export const faqItems = [
  {
    question: 'Do I have to sign a long-term contract?',
    answer:
      "Actually beard single-origin coffee, twee 90's PBR Echo Park sartorial try-hard freegan Portland ennui. Selvage jean shorts 90's, Vice American Apparel try-hard food truck Shoreditch fap lomo Wes Anderson. Art party Thundercats High Life Tumblr",
  },
  {
    question: 'Can I pay for a whole year?',
    answer:
      "Actually beard single-origin coffee, twee 90's PBR Echo Park sartorial try-hard freegan Portland ennui. Selvage jean shorts 90's, Vice American Apparel try-hard food truck Shoreditch fap lomo Wes Anderson. Art party Thundercats High Life Tumblr",
  },
  {
    question: 'What if I need help?',
    answer:
      "Actually beard single-origin coffee, twee 90's PBR Echo Park sartorial try-hard freegan Portland ennui. Selvage jean shorts 90's, Vice American Apparel try-hard food truck Shoreditch fap lomo Wes Anderson. Art party Thundercats High Life Tumblr",
  },
]

export const freePlanFeatures = [
  { label: '1 Active Job', included: true },
  { label: 'Basic List Placement', included: true },
  { label: 'Unlimited Job Applicants', included: false },
  { label: 'Invite Anyone to Apply to Your Jobs', included: false },
]

export const premiumPlanFeatures = [
  'Unlimited Job Posts',
  'Instant Job Post Approval',
  'Premium List Placement',
  'Unlimited Job Applicants',
]

export const features = [
  {
    badge: 'Global Reach',
    title: 'The First Fully Global Job Board, Anywhere, Ever',
    description:
      'RemoteRecruit connects candidates with opportunities around the world. With today’s remote-first workforce, you need to be able to find the best jobs and the best people for them, wherever they may be.',
    image: featureGlobalReach,
    imageAlt: 'Global job board preview with candidate profiles',
    reverse: false,
  },
  {
    badge: 'Actually Fee Free',
    title: 'Fee-Free Forever',
    description:
      'We don’t charge you fees and we don’t put up paywalls. We’re the bridge that connects job opportunities with the best candidates, with no middleman involved.',
    image: featureFeeFree,
    imageAlt: 'Premium membership features preview',
    reverse: true,
  },
  {
    badge: 'Custom Profile',
    title: 'Showcase Your Talents',
    description:
      'Personalize your profile with everything that makes you unique. Add an introductory video and other media for a personal touch that stands out to employers and candidates.',
    image: featureShowcase,
    imageAlt: 'Talent profile showcase preview',
    reverse: false,
  },
]
