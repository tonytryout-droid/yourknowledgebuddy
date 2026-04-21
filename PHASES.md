# YKB Build Phases

## Status Key
- [ ] Not started
- [~] In progress
- [x] Done

---

## Phase 0 — Project Bootstrap
- [x] `npx create-next-app@latest` with TypeScript + Tailwind + App Router
- [x] Configure `tailwind.config.ts` with design tokens
- [x] Set up `globals.css` with CSS variables + base reset
- [x] Install dependencies: framer-motion, clsx, tailwind-merge
- [x] Configure `next.config.ts` for image domains
- [x] Scaffold all empty component files
- [x] Add Google Fonts to `app/layout.tsx`

## Phase 1 — Data Layer
- [x] `src/data/services.ts` — 4 service objects
- [x] `src/data/testimonials.ts` — 3–6 testimonial objects
- [x] `src/data/videos.ts` — 4 YouTube video objects
- [x] `src/data/blog.ts` — 3 blog post objects
- [x] `src/lib/constants.ts` — nav links, social links, external URLs
- [x] `src/lib/utils.ts` — cn(), formatDate()

## Phase 2 — Atoms (UI primitives)
- [x] `Button` — variants: primary, ghost, sizes: default, sm
- [x] `Badge` — variants: visa, country, role, popular, updated, live
- [x] `SectionLabel` — eyebrow text (amber, uppercase, tracked)
- [x] `RevealWrapper` — useScrollReveal hook + useScrolled hook

## Phase 3 — Layout Shell
- [x] `app/layout.tsx` — fonts, metadata, body wrapper
- [x] `app/globals.css` — CSS vars, reset, base styles
- [x] `Nav` — links, CTA button, sticky + blur on scroll, mobile toggle
- [x] `Footer` — 4 columns, social links, auto copyright year

## Phase 4 — Hero + TrustBar
- [x] `Hero` — headline, sub, 2 CTAs, proof stats, destination cards
- [x] `TrustBar` — marquee strip of social proof claims

## Phase 5 — Services
- [x] `Services` — 4 pricing cards, featured card, prices inline, feature lists

## Phase 6 — Testimonials
- [x] `Testimonials` — 3 cards, outcome badge trifecta, avatar, cite

## Phase 7 — Videos + Blog
- [x] `Videos` — 4 YouTube cards (thumbnail + title only, no description)
- [x] `Blog` — 3 blog cards with "Updated 2026" badges

## Phase 8 — Lead Magnet
- [x] `LeadMagnet` — doc preview left, email form right, form submission handler

## Phase 9 — About
- [x] `About` — photo/stat block left, bio + flags + CTA right

## Phase 10 — Polish
- [x] Framer Motion page load animation (Nav + Hero stagger)
- [x] Mobile responsive audit (375px, 768px, 1024px breakpoints)
- [x] Keyboard navigation audit
- [x] next/image for all images
- [x] Metadata / OG tags in layout.tsx
- [x] `npm run build` — zero errors
- [ ] Vercel deploy config (manual step — see below)
