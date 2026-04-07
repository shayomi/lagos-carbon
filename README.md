# Lagos Carbon — Web Platform

**Africa's first compliance-driven Environmental Market**, built in Lagos State, Nigeria.

This repository contains the public-facing marketing and investor platform for Lagos Carbon — a Next.js 16 web application showcasing the investment opportunity, project portfolio, platform technology, and Q2/Q3 2026 roadmap.

---

## Overview

Lagos Carbon operates a compliance Environmental Market that issues Article 6-aligned carbon credits across solar rooftop, waste-to-energy, clean cooking, vehicle electrification, circular economy, and regenerative agriculture projects in Lagos State. The platform is co-developed with LASEPA (Lagos State Environmental Protection Agency) and powered by Denominator's KANA MRV infrastructure.

**Key facts:**
- Lagos emits **40 million tonnes CO₂/year**, growing at 7% annually
- **$2M investment target** — 5–6× MOIC, 5-year horizon
- **Article 6 of the Paris Agreement** aligned credits
- **£2M matched** by Delta Capita Environmental Markets (DCEM)
- Production registry target: **May 2026**

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, fully static/SSG) |
| Language | TypeScript (strict, zero `any`) |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui (Base UI primitives) |
| Animations | Framer Motion |
| Icons | Lucide React |
| Forms | react-hook-form + Zod |
| Fonts | Cormorant Garamond (headings) · Plus Jakarta Sans (body) |

---

## Design System

The brand aesthetic is **deep-forest green + warm gold** — sovereign wealth fund meets climate tech editorial. Defined as CSS custom properties in `app/globals.css`:

| Token | Value | Use |
|---|---|---|
| `--color-lc-forest` | `#0D3B2E` | Primary brand green |
| `--color-lc-gold` | `#C9A84C` | Accent, CTAs, rules |
| `--color-lc-terra` | `#B85C38` | Secondary accent |
| `--color-lc-cream` | `#F7F3EC` | Warm off-white surface |
| `--color-lc-ink` | `#0A1A12` | Near-black base |

Fonts are self-hosted via `next/font/google` — no external font requests at runtime.

---

## Project Structure

```
web/
├── app/
│   ├── layout.tsx              # Root layout — fonts, Navbar, Footer
│   ├── page.tsx                # Homepage
│   ├── about/page.tsx          # Mission, corporate structure, expansion phases
│   ├── projects/
│   │   ├── page.tsx            # Project listing with filter bar
│   │   └── [slug]/page.tsx     # Individual project detail (SSG)
│   ├── invest/page.tsx         # Investment case + expression of interest form
│   ├── platform/page.tsx       # Denominator KANA technology overview
│   ├── team/page.tsx           # Leadership, knowledge, and operational consultants
│   └── workplan/page.tsx       # Q2/Q3 2026 milestone timeline + KPI tracker
├── components/
│   ├── ui/                     # shadcn/ui primitives
│   ├── Navbar.tsx              # Sticky navbar with mobile Sheet drawer
│   ├── Footer.tsx
│   ├── PageHero.tsx            # Reusable inner-page dark hero banner
│   ├── ProjectCard.tsx         # Project card with type/status badges
│   ├── SectionHeader.tsx       # Consistent eyebrow + heading + subheading
│   └── StatBadge.tsx           # Animated scroll-triggered stat display
└── lib/
    └── data/
        ├── projects.ts         # 7 typed project objects with slug, MRV, methodology
        ├── team.ts             # 9 typed team member objects by category
        └── milestones.ts       # Q2/Q3 milestones + KPI tracker data
```

---

## Pages

| Route | Description |
|---|---|
| `/` | Homepage — hero, stat bar, mission, project strip, why now, team preview, CTA |
| `/about` | Mission, hub-and-spoke SVG diagram, Phase 1→2 expansion, LASEPA partnership |
| `/projects` | Filterable project grid (7 projects, 6 types) |
| `/projects/[slug]` | Project detail — rationale, MRV approach, Denominator integration, related projects |
| `/invest` | Investment highlights, use of proceeds bar chart, 3-phase funding model, Delta Capita section, interest form |
| `/platform` | Denominator overview, KANA Hub/Seed/Registry 3-panel, Article 6 callout, onboarding timeline |
| `/team` | Leadership bios, knowledge consultants, operational and market advisors |
| `/workplan` | KPI tracker, week-by-week Gantt-style milestone timeline, Delivery Unit structure |

All routes are **fully static** (SSG/`○`) — no server runtime required.

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Install & run

```bash
# from the repo root
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
```

Produces a fully static export. All 17 routes are pre-rendered at build time.

### Type-check

```bash
npx tsc --noEmit
```

---

## Data Layer

All content is sourced from TypeScript files in `lib/data/` — no CMS or external API required.

- **`projects.ts`** — 7 projects with `slug`, `name`, `type`, `partner`, `description`, `rationale`, `mrvApproach`, `methodology`, `status`, `expectedCredits`, `location`
- **`team.ts`** — 9 members categorised as `Leadership | Knowledge | Operational | Market`
- **`milestones.ts`** — 8 Q2/Q3 milestones with `activities`, `deliverable`, `payment`, `kpi`, `status` + 6 KPI tracker items

To update content, edit these files and rebuild.

---

## Deployment

The app is optimised for **Vercel** (zero-config):

```bash
# push to main → Vercel auto-deploys
git push origin main
```

Or deploy to any static host (Netlify, Cloudflare Pages, AWS S3+CloudFront) by running `npm run build` and serving the `.next` output.

**Environment variables:** None required for production. The invest form currently shows a success toast on submit — wire `app/invest/page.tsx` `onSubmit` to your preferred email/CRM API to activate.

---

## Key Components

### `<Navbar />`
Sticky, transparent-on-hero then dark-on-scroll. Mobile hamburger via shadcn `Sheet`. Active route highlighting via `usePathname`.

### `<ProjectCard />`
Links to `/projects/[slug]`. Renders type and status badges with colour-coded variants. Hover lift animation via `card-lift` utility.

### `<StatBadge />`
Scroll-triggered `IntersectionObserver` fade-up with gold gradient text shimmer.

### `<SectionHeader />`
`eyebrow → gold rule → h2 → subheading` pattern. Accepts `light` prop for dark-background sections and `align="center"` for centred layouts.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make changes and run `npm run build` to verify no type errors
4. Open a pull request against `main`

---

## Project Background

Lagos Carbon is a compliance-driven Environmental Market initiative backed by:

- **LASEPA** — Lagos State Environmental Protection Agency (regulatory partner)
- **Delta Capita Environmental Markets (DCEM)** — technology infrastructure + £2M implementation funding
- **Denominator** — KANA MRV platform, AI-driven certification, digital registry

**Target:** Production registry live May 2026 · 24-project pipeline by 1 July 2026 · 5–6× MOIC over 5 years.

---

*For investment enquiries, visit [/invest](/invest) or contact the Lagos Carbon team directly.*
