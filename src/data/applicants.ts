export type ApplicantTab = 'new' | 'invites' | 'shortlisted' | 'rejected'

export type Applicant = {
  id: string
  name: string
  title: string
  salaryRange: string
  hourlyRate: number
  skills: string[]
  status: ApplicantTab
  language: string
  country: string
  videoUrl: string
  thumbnailUrl: string
}

export const MOCK_COVER_VIDEO =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'

const PLACEHOLDER_THUMBNAIL =
  "data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20width%3D'640'%20height%3D'360'%20viewBox%3D'0%200%20640%20360'%3E%3Cdefs%3E%3ClinearGradient%20id%3D'g'%20x1%3D'0%25'%20y1%3D'0%25'%20x2%3D'100%25'%20y2%3D'100%25'%3E%3Cstop%20offset%3D'0%25'%20stop-color%3D'%231a337e'%2F%3E%3Cstop%20offset%3D'100%25'%20stop-color%3D'%23285595'%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D'640'%20height%3D'360'%20fill%3D'url(%23g)'%2F%3E%3C%2Fsvg%3E"

function withMedia(
  applicant: Omit<Applicant, 'videoUrl' | 'thumbnailUrl'>,
): Applicant {
  return {
    ...applicant,
    videoUrl: MOCK_COVER_VIDEO,
    thumbnailUrl: PLACEHOLDER_THUMBNAIL,
  }
}

export type ApplicantFilters = {
  hourly: boolean
  hourlyAmount: string
  annualSalary: boolean
  annualAmount: string
  bothPay: boolean
  sortPayBy: 'all' | 'low-high' | 'high-low'
  sortSalaryBy: 'asc' | 'desc'
  language: string
  countries: string[]
  aiRanking: boolean
  englishProficiency: number
  experienceMatch: number
}

export const defaultFilters: ApplicantFilters = {
  hourly: false,
  hourlyAmount: '',
  annualSalary: true,
  annualAmount: '',
  bothPay: true,
  sortPayBy: 'all',
  sortSalaryBy: 'asc',
  language: 'all',
  countries: ['United States'],
  aiRanking: true,
  englishProficiency: 70,
  experienceMatch: 60,
}

export const jobPost = {
  title: 'Senior UI/UX Designer needed for ongoing support',
  company: 'Design Studio Co.',
}

export const applicantTabs: { id: ApplicantTab; label: string; highlight?: boolean }[] = [
  { id: 'new', label: 'New Applicants', highlight: true },
  { id: 'invites', label: 'Invites' },
  { id: 'shortlisted', label: 'Shortlisted' },
  { id: 'rejected', label: 'Rejected' },
]

const baseApplicants: Applicant[] = [
  withMedia({
    id: '1',
    name: 'Joel Diamond',
    title: 'Software Engineer',
    salaryRange: '$120 - $234 per hour',
    hourlyRate: 177,
    skills: ['Photoshop', 'Figma', 'illustration'],
    status: 'new',
    language: 'English',
    country: 'United States',
  }),
  withMedia({
    id: '2',
    name: 'Sarah Mitchell',
    title: 'UI/UX Designer',
    salaryRange: '$95 - $180 per hour',
    hourlyRate: 137,
    skills: ['Figma', 'Sketch', 'Prototyping'],
    status: 'new',
    language: 'English',
    country: 'United States',
  }),
  withMedia({
    id: '3',
    name: 'Marcus Chen',
    title: 'Frontend Developer',
    salaryRange: '$110 - $200 per hour',
    hourlyRate: 155,
    skills: ['React', 'TypeScript', 'CSS'],
    status: 'new',
    language: 'English',
    country: 'Canada',
  }),
  withMedia({
    id: '4',
    name: 'Elena Rodriguez',
    title: 'Product Designer',
    salaryRange: '$100 - $190 per hour',
    hourlyRate: 145,
    skills: ['Figma', 'User Research', 'Wireframing'],
    status: 'new',
    language: 'Spanish',
    country: 'United States',
  }),
  withMedia({
    id: '5',
    name: 'David Park',
    title: 'Visual Designer',
    salaryRange: '$85 - $160 per hour',
    hourlyRate: 122,
    skills: ['Illustration', 'Branding', 'Photoshop'],
    status: 'new',
    language: 'English',
    country: 'United States',
  }),
  withMedia({
    id: '6',
    name: 'Amira Hassan',
    title: 'UX Researcher',
    salaryRange: '$90 - $175 per hour',
    hourlyRate: 132,
    skills: ['Research', 'Analytics', 'Figma'],
    status: 'new',
    language: 'English',
    country: 'United Kingdom',
  }),
  withMedia({
    id: '7',
    name: 'James Wilson',
    title: 'Interaction Designer',
    salaryRange: '$105 - $195 per hour',
    hourlyRate: 150,
    skills: ['Figma', 'Motion', 'Prototyping'],
    status: 'invites',
    language: 'English',
    country: 'United States',
  }),
  withMedia({
    id: '8',
    name: 'Priya Sharma',
    title: 'Design Lead',
    salaryRange: '$130 - $220 per hour',
    hourlyRate: 175,
    skills: ['Leadership', 'Figma', 'Design Systems'],
    status: 'invites',
    language: 'English',
    country: 'India',
  }),
  withMedia({
    id: '9',
    name: 'Tom Bradley',
    title: 'Senior UX Designer',
    salaryRange: '$115 - $210 per hour',
    hourlyRate: 162,
    skills: ['UX', 'Figma', 'Workshops'],
    status: 'shortlisted',
    language: 'English',
    country: 'United States',
  }),
  withMedia({
    id: '10',
    name: 'Lisa Nguyen',
    title: 'Product Designer',
    salaryRange: '$98 - $185 per hour',
    hourlyRate: 141,
    skills: ['Figma', 'Research', 'UI'],
    status: 'shortlisted',
    language: 'English',
    country: 'United States',
  }),
  withMedia({
    id: '11',
    name: 'Carlos Mendez',
    title: 'UI Designer',
    salaryRange: '$80 - $150 per hour',
    hourlyRate: 115,
    skills: ['Photoshop', 'Illustrator', 'Web'],
    status: 'rejected',
    language: 'Spanish',
    country: 'Mexico',
  }),
  withMedia({
    id: '12',
    name: 'Nina Kowalski',
    title: 'Graphic Designer',
    salaryRange: '$75 - $140 per hour',
    hourlyRate: 107,
    skills: ['Branding', 'Print', 'Illustration'],
    status: 'rejected',
    language: 'English',
    country: 'Poland',
  }),
]

const generatedNewApplicants: Applicant[] = Array.from({ length: 150 }, (_, index) =>
  withMedia({
    id: `generated-${index + 1}`,
    name: 'Joel Diamond',
    title: 'Software Engineer',
    salaryRange: '$120 - $234 per hour',
    hourlyRate: 177,
    skills: ['Photoshop', 'Figma', 'illustration'],
    status: 'new',
    language: 'English',
    country: 'United States',
  }),
)

export const applicants: Applicant[] = [...baseApplicants, ...generatedNewApplicants]

export const navItems = [
  { id: 'find', label: 'Find Candidates', icon: 'search' as const },
  { id: 'jobs', label: 'Your Job Posts', icon: 'briefcase' as const, badge: 8, active: true },
  { id: 'profile', label: 'Profile', icon: 'user' as const },
  { id: 'messages', label: 'Messages', icon: 'message' as const, badge: 23 },
  { id: 'settings', label: 'Settings', icon: 'settings' as const },
  { id: 'help', label: 'Help', icon: 'help' as const },
]

export const mobileNavItems = [
  { id: 'search', label: 'Search', icon: 'search' as const },
  { id: 'jobs', label: 'Jobs', icon: 'briefcase' as const, active: true },
  { id: 'settings', label: 'Settings', icon: 'settings' as const },
  { id: 'messages', label: 'Messages', icon: 'message' as const },
  { id: 'profile', label: 'Profile', icon: 'user' as const },
]

export function getTabCounts(records: Applicant[]) {
  return applicantTabs.reduce(
    (counts, tab) => {
      counts[tab.id] = records.filter((a) => a.status === tab.id).length
      return counts
    },
    {} as Record<ApplicantTab, number>,
  )
}
