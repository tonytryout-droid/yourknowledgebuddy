export interface Testimonial {
  id: string
  quote: string
  personName: string
  initials: string
  origin: string
  destination: string
  year: number
  jobTitle: string
  visaType: string
  country: string
}

export const testimonials: Testimonial[] = [
  {
    id: 'priya-uk',
    quote:
      "I had been applying for 8 months and getting nowhere. One session with Sarika completely changed my approach -- she spotted that my CV was not formatted for UK ATS systems at all. Six weeks later I had a Tier 2 offer from a London NHS trust. I genuinely did not think it was possible that fast.",
    personName: 'Priya M.',
    initials: 'PM',
    origin: 'India',
    destination: 'United Kingdom',
    year: 2025,
    jobTitle: 'Pharmacist',
    visaType: 'Skilled Worker Visa',
    country: 'United Kingdom',
  },
  {
    id: 'chidi-canada',
    quote:
      "Adi broke down Express Entry in a way no YouTube video had managed to. He told me exactly which NOC codes to target, how to boost my CRS score, and which provinces were drawing invitations for my profile. Got my ITA four months after our call. Moving to Toronto in March.",
    personName: 'Chidi O.',
    initials: 'CO',
    origin: 'Nigeria',
    destination: 'Canada',
    year: 2025,
    jobTitle: 'Software Engineer',
    visaType: 'Express Entry (CEC)',
    country: 'Canada',
  },
  {
    id: 'jana-australia',
    quote:
      "I was confused about whether to go the TSS or PR pathway. Sarika laid out both routes side by side, identified a skills assessment shortcut I had not found on IMMI, and pointed me to employers actively sponsoring my occupation. I am now working in Melbourne on a 482 visa with a PR nomination in progress.",
    personName: 'Jana R.',
    initials: 'JR',
    origin: 'Philippines',
    destination: 'Australia',
    year: 2026,
    jobTitle: 'Registered Nurse',
    visaType: 'Subclass 482 (TSS)',
    country: 'Australia',
  },
]
