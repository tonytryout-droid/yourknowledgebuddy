# YKB Website — Claude Code Project Memory

## What this project is
A redesign of yourknowledgebuddy.com — an immigration and career coaching site
run by Sarika & Adi. They help international professionals land sponsored jobs
in the UK, Canada, Australia, Ireland, and New Zealand.

The redesign fixes: broken IA, hero CTA overload, missing social proof, raw
YouTube descriptions in the UI, domain fragmentation, and stale blog dates.

## Stack
- Next.js 14 (App Router)
- TypeScript (strict)
- Tailwind CSS (design token config, NOT arbitrary values)
- Framer Motion (scroll reveals, micro-interactions)
- Resend API (lead magnet email delivery)
- Vercel (deployment)

## Design Skill
**ALWAYS read `skills/ykb-design/SKILL.md` before writing any UI code.**
Every component decision — spacing, type scale, color, interaction — must be
grounded in that skill. It is the source of truth for why things look the way
they look. Not aesthetics for aesthetics' sake: psychology-backed decisions.

## Design Tokens (canonical — never deviate)
```
navy:    #0B1425   (primary background)
navy2:   #0F1E35   (surface)
navy3:   #162640   (elevated surface)
amber:   #E8A020   (primary accent — CTAs, highlights)
amber2:  #F5B942   (hover state)
cream:   #F5EFE6   (primary text)
cream2:  #EDE5D8   (secondary text)
muted:   #8899AA   (tertiary text)
green:   #1DBF8F   (success / positive outcomes)
```

## Typography
- Display: Fraunces (serif, variable — weight 300/600/800, optical size 9–144)
- Body: DM Sans (weight 300/400/500/600)
- Google Fonts import in `app/layout.tsx` only — nowhere else
- Scale: 12 / 14 / 16 / 18 / 20 / 24 / 32 / 40 / 48 / 56 / 72px

## Project Structure
```
src/
  app/
    layout.tsx          # Fonts, metadata, globals
    page.tsx            # Homepage composition only
    globals.css         # CSS variables + base reset
  components/
    ui/                 # Atoms: Button, Badge, Card, Input
    sections/           # Organisms: Hero, Services, Testimonials...
  lib/
    utils.ts            # cn(), formatDate(), etc.
    constants.ts        # Nav links, social links, site metadata
  hooks/
    useScrollReveal.ts  # IntersectionObserver hook
    useScrolled.ts      # Nav sticky state
  data/
    services.ts         # Service card data
    testimonials.ts     # Success story data
    videos.ts           # YouTube video data
    blog.ts             # Blog post data
```

## Component Rules
1. Every section component is a named export from `components/sections/`
2. No inline styles — all values from Tailwind config tokens
3. All images use next/image with explicit width/height
4. All external links get `target="_blank" rel="noopener noreferrer"`
5. All interactive elements have focus-visible styles (accessibility)
6. Framer Motion variants defined at top of file, not inline in JSX
7. Data is imported from `data/` files — no hardcoded strings in components
8. Every CTA tracks a click event (console.log placeholder → swap for analytics)

## Conversion Architecture (do not change without justification)
- Hero: ONE primary CTA (Book Call) + ONE secondary (See Stories)
- Services: prices visible without click-through
- Testimonials: outcome badge trifecta (visa + country + role)
- Lead magnet: inline at ~40% page scroll
- Nav CTA: always visible on desktop
- Zero links to yourknowledgebuddyabroad.com anywhere

## Current Phase Tracking
See PHASES.md for which phases are done.

## Commands
```bash
npm run dev          # localhost:3000
npm run build        # production build check
npm run lint         # ESLint
npm run typecheck    # tsc --noEmit
```

## Key External Links
- Book consultation: https://topmate.io/knowledge_buddy
- YouTube: https://www.youtube.com/@YourKnowledgeBuddy
- Instagram: https://www.instagram.com/yourknowledgebuddy/
- Services (15min): https://services.yourknowledgebuddy.in/product/15-mins-video-call/
- Services (30min): https://services.yourknowledgebuddy.in/product/30-mins-video-call/
- Services (45min): https://services.yourknowledgebuddy.in/product/finding-job-abroad-cv-review-interview-tips-45-mins-meeting/
- Services (question): https://services.yourknowledgebuddy.in/product/have-a-question/
