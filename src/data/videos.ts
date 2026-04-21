export interface Video {
  id: string
  youtubeId: string
  title: string
  tag: string
  thumbnailUrl: string
}

export const videos: Video[] = [
  {
    id: 'v1',
    youtubeId: 'QYZqWZ0Iido',
    title: 'How to Get a Skilled Worker Visa Sponsor in the UK (Step-by-Step)',
    tag: 'UK Immigration',
    thumbnailUrl: 'https://img.youtube.com/vi/QYZqWZ0Iido/mqdefault.jpg',
  },
  {
    id: 'v2',
    youtubeId: 'iCJ7x46DN4w',
    title: 'Canada Express Entry 2025 — What Changed & How to Maximise Your CRS Score',
    tag: 'Canada PR',
    thumbnailUrl: 'https://img.youtube.com/vi/iCJ7x46DN4w/mqdefault.jpg',
  },
  {
    id: 'v3',
    youtubeId: 'f5Rj-VL0foA',
    title: 'Australia 482 vs 186 Visa — Which Pathway Is Right for You?',
    tag: 'Australia',
    thumbnailUrl: 'https://img.youtube.com/vi/f5Rj-VL0foA/mqdefault.jpg',
  },
  {
    id: 'v4',
    youtubeId: 'JMoXWU7E4ss',
    title: 'CV Tips That Get Interviews at Sponsoring Employers (Actual Examples)',
    tag: 'Job Search',
    thumbnailUrl: 'https://img.youtube.com/vi/JMoXWU7E4ss/mqdefault.jpg',
  },
]
