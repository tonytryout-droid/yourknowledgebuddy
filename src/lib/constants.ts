export interface NavLink {
  id: string
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
  icon: string
}

export const NAV_LINKS: NavLink[] = [
  { id: 'home',       label: 'Home',     href: '/' },
  { id: 'services',   label: 'Services', href: '/services' },
  { id: 'stories',    label: 'Stories',  href: '/#stories' },
  { id: 'videos',     label: 'Videos',   href: '/#videos' },
  { id: 'blog',       label: 'Blog',     href: '/#blog' },
  { id: 'about',      label: 'About',    href: '/#about' },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@YourKnowledgeBuddy',
    icon: 'youtube',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/yourknowledgebuddy/',
    icon: 'instagram',
  },
]

export const EXTERNAL_URLS = {
  bookCall:        'https://topmate.io/knowledge_buddy',
  youtube:         'https://www.youtube.com/@YourKnowledgeBuddy',
  instagram:       'https://www.instagram.com/yourknowledgebuddy/',
  service15min:    'https://services.yourknowledgebuddy.in/product/15-mins-video-call/',
  service30min:    'https://services.yourknowledgebuddy.in/product/30-mins-video-call/',
  service45min:    'https://services.yourknowledgebuddy.in/product/finding-job-abroad-cv-review-interview-tips-45-mins-meeting/',
  serviceQuestion: 'https://services.yourknowledgebuddy.in/product/have-a-question/',
} as const
