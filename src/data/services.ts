export interface Service {
  id: string
  title: string
  duration: number
  durationLabel?: string
  price: number
  badge: 'popular' | 'standard' | 'async'
  iconKey: 'message' | 'flash' | 'strategy' | 'target'
  description: string
  features: string[]
  href: string
  featured: boolean
}

export const services: Service[] = [
  {
    id: 'quick-question',
    title: 'Quick Question',
    duration: 15,
    durationLabel: 'written / async',
    price: 15,
    badge: 'async',
    iconKey: 'message',
    description:
      "One specific question answered in detail via written response. No scheduling, no waiting — ideal for a fast, focused answer.",
    features: [
      'One detailed written question',
      'Response within 24 hours',
      'No scheduling required',
      'Links to relevant resources',
    ],
    href: 'https://services.yourknowledgebuddy.in/product/have-a-question/',
    featured: false,
  },
  {
    id: '15min-call',
    title: '15-Minute Call',
    duration: 15,
    price: 25,
    badge: 'standard',
    iconKey: 'flash',
    description:
      "A focused call to get a quick answer, sanity-check your approach, or confirm you are on the right visa route.",
    features: [
      'Targeted Q&A on your situation',
      'Visa route confirmation',
      'Next-step guidance',
      'Follow-up resource links',
    ],
    href: 'https://services.yourknowledgebuddy.in/product/15-mins-video-call/',
    featured: false,
  },
  {
    id: '30min-call',
    title: '30-Minute Strategy Session',
    duration: 30,
    price: 45,
    badge: 'standard',
    iconKey: 'strategy',
    description:
      "Map your visa route, identify target employers, and leave with a clear, personalised action plan you can execute immediately.",
    features: [
      'Complete visa pathway mapping',
      'Sponsored employer targeting',
      'Personalised action plan',
      'Job search strategy advice',
      'Priority Q&A on blockers',
    ],
    href: 'https://services.yourknowledgebuddy.in/product/30-mins-video-call/',
    featured: false,
  },
  {
    id: '45min-full-consultation',
    title: 'Full Consultation + CV Review',
    duration: 45,
    price: 75,
    badge: 'popular',
    iconKey: 'target',
    description:
      "Our most comprehensive session. Deep-dive on your visa options, a tailored CV review for sponsored roles, and an end-to-end job search strategy.",
    features: [
      'Full visa eligibility assessment',
      'CV rewritten for sponsoring employers',
      'Interview prep & coaching tips',
      'End-to-end job search strategy',
      '48-hour follow-up by email',
    ],
    href: 'https://services.yourknowledgebuddy.in/product/finding-job-abroad-cv-review-interview-tips-45-mins-meeting/',
    featured: true,
  },
]
