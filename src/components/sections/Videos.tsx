'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Button } from '@/components/ui/Button'
import { videos, type Video } from '@/data/videos'
import { EXTERNAL_URLS } from '@/lib/constants'

// ─── Framer Motion variants — defined at file top per design skill ────────────

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const cardVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

// ─── Play button icon ─────────────────────────────────────────────────────────

function PlayIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="currentColor"
      className="ml-0.5"
      aria-hidden="true"
    >
      <path d="M5.5 3.5L14.5 9L5.5 14.5V3.5Z" />
    </svg>
  )
}

// ─── Video card ───────────────────────────────────────────────────────────────

function VideoCard({ video }: { video: Video }) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch: ${video.title}`}
      className={[
        'group flex flex-col',
        'rounded-xl border border-white/[0.1] bg-navy2/85 overflow-hidden',
        'hover:-translate-y-1 hover:border-amber/25',
        'transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-navy',
      ].join(' ')}
    >
      {/* Thumbnail with play overlay */}
      <div className="relative aspect-video overflow-hidden bg-navy3">
        <Image
          src={video.thumbnailUrl}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {/* Overlay tint */}
        <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/20 transition-colors duration-200" />
        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={[
              'w-12 h-12 rounded-full',
              'bg-amber text-navy',
              'flex items-center justify-center',
              'shadow-[0_4px_20px_rgba(232,160,32,0.4)]',
              'transition-transform duration-200',
              'group-hover:scale-110',
            ].join(' ')}
          >
            <PlayIcon />
          </div>
        </div>
      </div>

      {/* Card body — title and tag only, no description (Cognitive Load rule) */}
      <div className="flex flex-col gap-1.5 p-4">
        <span className="font-body text-[0.68rem] font-semibold uppercase tracking-eyebrow text-amber">
          {video.tag}
        </span>
        <p className="font-body text-sm text-cream leading-snug line-clamp-2">
          {video.title}
        </p>
      </div>
    </a>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function Videos() {
  const { ref, inView } = useScrollReveal<HTMLDivElement>()

  return (
    <section id="videos" className="bg-navy py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header row */}
        <SectionHeader
          label="Watch and Learn"
          title="Learn the Routes Before You Move"
          description="Clear explainers on sponsorship pathways, visa changes, and job-search strategy you can apply immediately."
          className="mb-12"
          action={
            <Button
              href={EXTERNAL_URLS.youtube}
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
            >
              All Videos &rarr;
            </Button>
          }
        />

        {/* 4-column grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
        >
          {videos.map((video) => (
            <motion.div key={video.id} variants={cardVariants}>
              <VideoCard video={video} />
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile "All Videos" link — visible only on small screens */}
        <div className="mt-8 flex justify-center sm:hidden">
          <Button href={EXTERNAL_URLS.youtube} variant="ghost" size="sm">
            All Videos &rarr;
          </Button>
        </div>

      </div>
    </section>
  )
}
