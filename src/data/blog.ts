export interface BlogPost {
  id: string
  title: string
  category: string
  readingMinutes: number
  countryCode: string
  href: string
  updatedDate: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 'uk-sponsored-jobs-2026',
    title: 'The 47 UK Companies Actively Sponsoring International Candidates Right Now',
    category: 'UK Immigration',
    readingMinutes: 8,
    countryCode: 'UK',
    href: 'https://www.yourknowledgebuddy.com/blog/uk-sponsored-jobs',
    updatedDate: 'April 2026',
  },
  {
    id: 'canada-express-entry-guide',
    title: 'Canada Express Entry 2026: Complete Guide for International Professionals',
    category: 'Canada PR',
    readingMinutes: 12,
    countryCode: 'CA',
    href: 'https://www.yourknowledgebuddy.com/blog/canada-express-entry',
    updatedDate: 'April 2026',
  },
  {
    id: 'australia-skilled-migration',
    title: 'Australia Skilled Migration: Your Fastest Pathway to PR in 2026',
    category: 'Australia',
    readingMinutes: 10,
    countryCode: 'AU',
    href: 'https://www.yourknowledgebuddy.com/blog/australia-skilled-migration',
    updatedDate: 'April 2026',
  },
]
