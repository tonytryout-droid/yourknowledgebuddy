'use client'

import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { blogPosts, type BlogPost } from '@/data/blog'
import { cn } from '@/lib/utils'

// ─── Framer Motion variants — defined at file top per design skill ────────────

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const cardVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const countryTone: Record<string, string> = {
  UK: 'from-amber/18 via-amber/8 to-transparent',
  CA: 'from-green/18 via-green/8 to-transparent',
  AU: 'from-cream/14 via-white/[0.04] to-transparent',
}

// ─── Blog card ────────────────────────────────────────────────────────────────

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <a
      href={post.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Read: ${post.title}`}
      className={[
        'group flex flex-col h-full',
        'bg-navy rounded-xl border border-white/[0.1] overflow-hidden',
        'hover:-translate-y-1 hover:border-amber/30',
        'transition-all duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-navy2',
      ].join(' ')}
    >
      {/* Emoji header — 16:9, gradient bg */}
      <div
        className={[
          'aspect-video flex items-center justify-center',
          cn('bg-gradient-to-br from-navy3 via-navy2 to-navy3', countryTone[post.countryCode]),
          'border-b border-white/[0.06]',
          'overflow-hidden',
        ].join(' ')}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-body text-[0.65rem] font-semibold uppercase tracking-eyebrow text-muted">
            Country Focus
          </span>
          <span className="font-display text-4xl font-semibold text-cream/90 transition-transform duration-300 group-hover:scale-105">
            {post.countryCode}
          </span>
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-grow p-5">
        {/* Category */}
        <span className="font-body text-[0.68rem] font-semibold uppercase tracking-eyebrow text-amber mb-2">
          {post.category}
        </span>

        {/* Title — 2-line clamp, Fraunces */}
        <h3 className="font-display font-semibold text-cream leading-snug line-clamp-2 mb-4 flex-grow"
            style={{ fontSize: 'clamp(1.05rem, 2vw, 1.2rem)' }}>
          {post.title}
        </h3>

        {/* Meta row */}
        <div className="mt-auto flex items-center gap-3">
          <Badge variant="updated">{post.updatedDate}</Badge>
          <span className="font-body text-xs text-muted">
            {post.readingMinutes}&nbsp;min read
          </span>
        </div>
      </div>
    </a>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function Blog() {
  const { ref, inView } = useScrollReveal<HTMLDivElement>()

  return (
    <section id="blog" className="bg-navy2 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header row */}
        <SectionHeader
          label="From the Blog"
          title="Guides Worth Reading Before You Apply"
          description="Practical long-form guides that break down routes, eligibility, and execution steps by destination."
          className="mb-12"
          action={
            <Button
              href="https://www.yourknowledgebuddy.com/blog"
              variant="ghost"
              size="sm"
              className="hidden sm:inline-flex"
            >
              All Articles &rarr;
            </Button>
          }
        />

        {/* 3-column grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch"
        >
          {blogPosts.map((post) => (
            <motion.div key={post.id} variants={cardVariants} className="flex">
              <BlogCard post={post} />
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile "All Articles" link */}
        <div className="mt-8 flex justify-center sm:hidden">
          <Button href="https://www.yourknowledgebuddy.com/blog" variant="ghost" size="sm">
            All Articles &rarr;
          </Button>
        </div>

      </div>
    </section>
  )
}
