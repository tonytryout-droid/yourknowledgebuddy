'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrolled } from '@/hooks/useScrolled'
import { Button } from '@/components/ui/Button'
import { NAV_LINKS, EXTERNAL_URLS } from '@/lib/constants'
import { cn } from '@/lib/utils'

// Framer Motion variants — defined at file top per design skill
const navVariants = {
  hidden:  { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
}

const drawerVariants = {
  hidden: { opacity: 0, y: -6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.18, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -6, transition: { duration: 0.14, ease: 'easeIn' } },
}

const drawerLinkVariants = {
  hidden:  { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0 },
}

const drawerContainerVariants = {
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
}

function HamburgerIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
      <line x1="2" y1="5"  x2="20" y2="5" />
      <line x1="2" y1="11" x2="20" y2="11" />
      <line x1="2" y1="17" x2="20" y2="17" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
      <line x1="3" y1="3" x2="19" y2="19" />
      <line x1="19" y1="3" x2="3"  y2="19" />
    </svg>
  )
}

export function Nav() {
  const scrolled = useScrolled()
  const [isOpen, setIsOpen] = useState(false)

  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <motion.nav
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className={cn(
        'fixed inset-x-0 top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'bg-navy/92 backdrop-blur-md border-b border-white/[0.08] py-3'
          : 'py-5'
      )}
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <a
            href="/"
            className="font-display text-[1.15rem] font-semibold tracking-tight text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-navy rounded-sm"
          >
            Your<span className="text-amber">Knowledge</span>Buddy
          </a>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-7 list-none" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="font-body text-sm font-medium text-cream/75 hover:text-cream transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <Button
              href={EXTERNAL_URLS.bookCall}
              variant="primary"
              size="sm"
              className="hidden md:inline-flex"
            >
              Book a Call
            </Button>

            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className="md:hidden flex items-center justify-center w-11 h-11 text-cream/80 hover:text-cream transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber rounded-sm"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <CloseIcon /> : <HamburgerIcon />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden absolute inset-x-0 top-full bg-navy2/98 backdrop-blur-md border-b border-white/[0.08]"
          >
            <motion.ul
              variants={drawerContainerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col px-4 pt-4 pb-6 gap-1 list-none"
              role="list"
            >
              {NAV_LINKS.map((link) => (
                <motion.li key={link.id} variants={drawerLinkVariants}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block py-3 px-2 font-body text-base font-medium text-cream/80 hover:text-cream border-b border-white/[0.06] transition-colors"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={drawerLinkVariants} className="pt-4">
                <Button
                  href={EXTERNAL_URLS.bookCall}
                  variant="primary"
                  className="w-full justify-center"
                  onClick={closeMenu}
                >
                  Book a Call
                </Button>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
