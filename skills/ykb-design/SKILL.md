---
name: ykb-design
description: >
  Psychology-backed design system for the YourKnowledgeBuddy website.
  Read this skill BEFORE writing any UI component, layout, spacing, color,
  typography, or interaction code. It converts growth.design principles into
  concrete implementation rules — every design decision must have a cognitive
  science rationale. Use whenever building or modifying any visual component,
  deciding on spacing, choosing colors, writing CTA copy, or structuring
  information hierarchy on this project.
---

# YKB Design Skill
### Grounded in growth.design — Every pixel earns its place

The difference between a designed interface and a vibe-coded one is
**intentionality**: every decision traces back to how humans perceive,
process, and act on information. This skill translates that into rules you
execute without thinking.

---

## 1. Cognitive Load — Miller's Law & Chunking

**Principle**: Working memory holds 7±2 items (Miller, 1956). Exceed that and
users freeze, leave, or make poor decisions.

**Implementation rules:**
- Nav: maximum 6 links. Currently: Home · Services · Stories · Videos · Blog · About. Do not add more.
- Services section: exactly 4 cards. Do not add a fifth without removing one.
- Hero CTAs: maximum 2 (one primary, one ghost). Never 3.
- Feature lists per service card: 3–5 items. Stop at 5.
- Destination cards in hero: 5 max. Grouped visually (UK featured, 4 secondary).
- Footer columns: max 4. Each column max 6 links.
- Form fields: ask for email only. Never name + email + phone at once.

**How to chunk:**
```
Bad:  A wall of copy explaining all 4 services
Good: 4 discrete cards, each isolated by whitespace + border
```

White space is not empty — it's a **cognitive separator**. Generous padding
between sections (96px / py-24) signals "new topic, reset attention."

---

## 2. Visual Hierarchy — Pre-Attentive Attributes

Users don't read — they scan. In <100ms the brain registers: **size, color,
contrast, and motion** before conscious thought begins (Ware, 2004).

**The 3-tier hierarchy rule — apply to every section:**
```
Tier 1 (grab): Section headline — Fraunces, large, high contrast
Tier 2 (context): Supporting copy — DM Sans, medium, muted color
Tier 3 (action): CTA — amber background, navy text, isolated by space
```

**Color as signal, not decoration:**
- `amber` = primary action (CTAs, highlights, accents). Use sparingly — if
  everything is amber, nothing is amber.
- `green` = positive outcome (visa success badges, live indicator, form success)
- `cream` = primary text (high contrast on navy)
- `muted` = secondary/supporting text only — never for anything the user must act on

**Size contrast ratios** (do not flatten these):
```
Display headline:  clamp(2.6rem, 5.5vw, 5rem)   — Fraunces 600
Section heading:   clamp(1.9rem, 3.5vw, 2.8rem)  — Fraunces 600
Card heading:      clamp(1.1rem, 2vw, 1.4rem)     — Fraunces 600
Body:              1rem / 1.6rem                   — DM Sans 400
Label/eyebrow:     0.72rem, 0.16em tracking, 600  — DM Sans, UPPERCASE
```

Never reduce a heading to the same visual weight as body copy — they must be
**perceptibly different sizes**. A 2px difference is invisible. Use the scale.

---

## 3. Decision Architecture — Hick's Law

**Principle**: Decision time increases logarithmically with the number of
choices (Hick, 1952). Every additional option has a cost.

**Application to this site:**

| Location | Options | Rationale |
|---|---|---|
| Hero CTAs | 2 | Primary + escape route |
| Nav | 6 | Identity + 4 destinations + 1 utility |
| Service cards | 4 | Matches user intent types |
| Testimonial badges | 3 per card | Visa · Country · Role — complete picture |
| Footer links per col | ≤6 | Below conscious chunking limit |

**Featured option bias** (Compromise Effect):
When presenting multiple price options, the middle/featured option gets
disproportionate selection. The 45-min session at £75 should always be
visually featured (larger, amber accent, "Most Popular" badge) — not because
it's arbitrary, but because it's the highest-value service for most clients.

**Anchoring:**
Show the £25 option first. After seeing £25, £75 feels reasonable, not expensive.
Never show the most expensive option first.

---

## 4. Trust Architecture — Cialdini's Principles

The site sells consulting to people making high-stakes life decisions. Trust is
the primary conversion lever. Every element either builds or destroys it.

**Social Proof** (Testimonials section):
- Specificity > vagueness. "Got sponsored" is weak. "Landed Tier 2 offer in
  6 weeks, from India to London, Software Engineer role" is strong.
- The outcome badge trifecta (visa type + country + job role) gives three
  data points a visitor can pattern-match against their own situation.
- Real names + initials avatar. Anonymous quotes score ~60% lower trust
  (Nielsen Norman Group, 2021).
- Numbers amplify: "600+ clients", "92% success rate" — anchors expectation.

**Authority:**
- YouTube subscriber count signals scale (social proof + authority combined)
- "Accepting clients" live indicator signals scarcity without being manipulative
- "Not legal advice" disclaimer in footer is counterintuitively trust-positive
  — transparency about limits increases trust in what you do claim

**Consistency:**
- Visual language must be consistent across every section. If a badge uses
  `rounded-full` in testimonials, it must use `rounded-full` in services.
  Inconsistency at the component level signals lack of craft, which transfers
  to perceived lack of professionalism in the service.

**Liking:**
- Founder photo + bio in About section — people buy from people, not brands.
  Real faces, informal tone, "we navigated this ourselves" = relatable authority.

---

## 5. Attention & Scroll Psychology — The F-Pattern

Eye-tracking studies (Nielsen, 2006) show users read the web in an F-pattern:
strong horizontal scan at top, weaker horizontal scan lower, then vertical
scan down the left margin.

**Implementation consequences:**
- Lead every section with the most important information on the **left**
- Section labels (`SERVICES`, `SUCCESS STORIES`) go **top-left**
- Social proof numbers in hero go **below the fold**— earned reveal, not
  cluttering the primary message
- The lead magnet form is at ~40% scroll — past the awareness zone but before
  the user has disengaged

**Progressive disclosure:**
Information revealed in this order builds commitment (foot-in-the-door):
```
1. Who you are / outcome promise (hero)
2. How much it costs (services — removes uncertainty early)
3. Proof it works (testimonials)
4. Free value capture (lead magnet)
5. Who exactly you are (about)
```
Do not reorder these sections without a conversion rationale.

---

## 6. The Fogg Behavior Model — B = MAP

Behavior = Motivation × Ability × Prompt. All three must be present at the
same moment for a conversion to happen.

**Motivation** (already high — visitor is actively researching immigration):
- Amplify with specificity: "47 companies currently sponsoring" > "sponsored jobs"
- Loss frame: "Without Getting Stuck" activates loss aversion (Kahneman, 1979)
  — people are 2x more motivated to avoid loss than to achieve equivalent gain

**Ability** (reduce friction to zero):
- CTA links directly to booking page — no intermediate pages
- Email form: 1 field only. No CAPTCHA on first interaction.
- Service cards: all info visible without expanding/clicking
- Mobile: buttons minimum 44×44px touch target (Apple HIG)

**Prompt** (timing + placement):
- Primary: hero CTA (visible on load — highest intent moment)
- Secondary: Nav "Book a Call" (persistent — recovers lost intent)
- Tertiary: Each service card CTA (captures decision-stage visitors)
- Quaternary: Lead magnet (captures non-booking visitors who still want value)

---

## 7. Spacing System — 4px Base Grid

All spacing is a multiple of 4px. This is not aesthetic preference — it
enforces **visual rhythm** and prevents arbitrary values that accumulate into
inconsistency.

```
4px   = micro (icon gaps, badge padding y)
8px   = small (tag gap, inline spacing)
12px  = compact (form element internals)
16px  = base (card padding, list item gap)
24px  = section internal spacing
32px  = component separation
48px  = section header spacing
64px  = between-section breathing room
96px  = major section padding (py-24)
```

**Proximity as grouping signal** (Gestalt Law of Proximity):
Elements closer together are perceived as related. Elements with space between
them are perceived as distinct.
```
✓  Service card title + price = 8px gap (same concept)
✓  Service card + next card = 24px gap (related but distinct)
✓  Services section + Testimonials = 96px gap (new topic)
```

Never equalize spacing between elements of different relationships. If your
title and its supporting copy have the same gap as the copy and the next
section, you have destroyed the grouping signal.

---

## 8. Color Psychology & Contrast

**WCAG AA minimum (do not go below):**
- Normal text on navy: 4.5:1 contrast ratio
- Large text / bold on navy: 3:1 minimum
- `cream` (#F5EFE6) on `navy` (#0B1425): ~15:1 — excellent
- `muted` (#8899AA) on `navy` (#0B1425): ~4.8:1 — passes AA for body text
- `amber` (#E8A020) on `navy` (#0B1425): ~7.2:1 — excellent for CTAs
- Never use `muted` for interactive text — it is tertiary information only

**60-30-10 rule:**
- 60% navy (backgrounds)
- 30% cream/muted (text, borders)
- 10% amber (CTAs, accents, highlights)

Amber loses its attention-grabbing power if overused. If you find yourself
applying amber to more than 10% of the visual surface, audit and remove.

**Semantic color (do not reassign these meanings):**
- `green` = success outcome, positive state, "live" indicator
- `amber` = primary action, highlight, important
- `red`/danger = error states only (form validation)
- `muted` = non-critical, secondary, disabled

---

## 9. Micro-Interactions — Feedback Loops

Every interaction needs feedback. The absence of feedback creates anxiety and
uncertainty (Norman, The Design of Everyday Things).

**Required feedback states for every interactive element:**
```
Buttons:   default → hover (lift + color shift) → active (scale down) → loading → success/error
Links:     default → hover (color shift, no underline unless body copy)
Cards:     default → hover (translateY(-4px) + border highlight)
Forms:     default → focus (border color change) → error (red border + message) → success (green)
Nav:       default → scrolled (backdrop blur + border bottom)
```

**Implementation in Framer Motion:**
```typescript
// Define variants at file top — never inline
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
}

// Scroll reveal — use useInView, not scroll events
const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
```

**Staggered reveals:**
When multiple cards appear together, stagger by 80–100ms. This creates a
perception of fluid system responsiveness rather than a "page loaded and
everything jumped in."

```typescript
const containerVariants = {
  visible: { transition: { staggerChildren: 0.08 } }
}
```

**Never animate for its own sake.** Every animation must serve one of:
- Orient: show where something came from (slide in from direction of origin)
- Confirm: acknowledge an action was registered (button active state)
- Inform: communicate system state (loading spinner)
- Delight: reward interaction (success state) — use sparingly

---

## 10. Typography as Cognitive Signal

Typography is not decoration — it communicates hierarchy before a word is read.

**Font pairing rationale:**
- `Fraunces` (serif, variable): editorial authority, gravitas, human warmth.
  The optical-size axis means it reads crisply at both large display sizes and
  small caption sizes. The italic variant signals emphasis without bold weight.
- `DM Sans` (geometric sans): clean, neutral, functional. Doesn't compete
  with Fraunces. Excellent legibility at UI sizes (12–16px).

**Rules:**
- Fraunces for: section headings, hero headline, testimonial quotes, card titles, display numbers
- DM Sans for: body copy, labels, nav, badges, metadata, CTAs
- Never mix within a single component's same hierarchy level
- Italics (`<em>`) in Fraunces signals the emotional hook in a headline:
  "Get a Sponsored Job Abroad — *Without* Getting Stuck"

**Line length** (optimal reading: 45–75 characters per line):
```
max-w-prose (65ch) for all body copy blocks
max-w-xl    for section sub-headings
No max-w on display headlines — they should run to their natural break
```

**Line height:**
```
Display headlines: 1.15 (tight — keeps multi-line heads compact)
Body copy:         1.7  (loose — maximises readability in paragraphs)
Card body:         1.6  (slightly tight for constrained card space)
Labels/badges:     1.0  (single line only — no wrapping)
```

---

## 11. Conversion Copy Rules

Good copy reduces cognitive load AND increases motivation simultaneously.

**Hero headline formula:**
```
[Audience escape] — [Without the pain]
"Get a Sponsored Job Abroad — Without Getting Stuck"
```
Not: "Career Coach, Youtuber, Mentor" (identity, not outcome)

**CTA copy rules:**
- Primary: verb + outcome ("Book Free Strategy Call")
- Never: "Click Here", "Learn More", "Submit" — zero outcome signal
- Directional arrow (→) on primary CTAs signals momentum, not vagueness
- Ghost CTA is always a lower-commitment alternative, not a competitor to primary

**Badge/label copy:**
- Outcome badges: past tense, concrete ("Skilled Worker Visa ✓")
- Service badges: scarcity/ranking ("⭐ Most Popular")
- Blog badges: freshness signal ("Updated 2026") — fights the staleness perception

---

## 12. Checklist — Before Shipping Any Component

Run through this before marking any component done:

- [ ] Is there a cognitive science rationale for every spacing value?
- [ ] Does color usage follow the 60-30-10 rule?
- [ ] Are there more than 2 CTAs competing for attention? If yes, remove one.
- [ ] Does every interactive element have all 4 feedback states?
- [ ] Is every text element passing WCAG AA contrast?
- [ ] Are Framer Motion variants defined at file top, not inline?
- [ ] Is all data imported from `data/` files (no hardcoded strings)?
- [ ] Is the visual hierarchy: headline > supporting copy > CTA (in that size order)?
- [ ] Does the component work at 375px mobile width?
- [ ] Is tab order logical? (keyboard nav test)
- [ ] Are all touch targets minimum 44×44px?
- [ ] Does the section add cognitive load or reduce it vs. what was there before?

If you cannot answer yes to all of these, the component is not done.

---

## Quick Reference: Psychology → Implementation

| Principle | Source | Implementation |
|---|---|---|
| 7±2 working memory | Miller's Law | Max 6 nav items, 4 service cards, 5 bullets |
| Decision time ∝ choices | Hick's Law | 2 hero CTAs maximum |
| Loss aversion 2× gain | Kahneman | "Without Getting Stuck" in headline |
| Featured option bias | Compromise Effect | 45-min card visually elevated |
| Pre-attentive: color | Ware | Amber for action only, sparingly |
| F-pattern scan | Nielsen | Key info always top-left in each section |
| Proximity = grouping | Gestalt | Tight spacing within groups, wide between |
| Social proof specificity | Cialdini | 3 outcome data points per testimonial |
| Foot-in-the-door | Freedman & Fraser | Section order: promise → proof → value → identity |
| Feedback loops | Norman | Every interactive element: hover/active/loading/success |
| Stagger reveals | Perception research | 80ms stagger on card groups |
| Anchoring | Behavioral economics | Show £25 option before £75 |
