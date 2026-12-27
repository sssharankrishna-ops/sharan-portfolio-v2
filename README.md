# Sharan Portfolio V2

Immersive Personal Engineering Portfolio for **Sharan Krishna S S** — built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Framer Motion, and Three.js / React Three Fiber.

> *"I don't just explore technology. I build with it."*

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + custom architectural design tokens
- **Typography:** Space Grotesk (display), Inter (body), JetBrains Mono (technical labels)
- **3D & Motion:** Three.js, React Three Fiber, Drei, Framer Motion
- **Icons:** Lucide React

## Design System

| Token | Value |
| --- | --- |
| Primary Background | `#101114` |
| Secondary Background | `#17191E` |
| Card Background | `#20242B` |
| Electric Cyan Accent | `#62E6FF` |
| Secondary Accent | `#A5B6C8` |
| Primary Text | `#F4F6F8` |
| Secondary Text | `#929BA8` |
| Borders | `rgba(255,255,255,0.09)` |

## Sections

1. **Navigation** — Floating glass-free border nav with active section pill & mobile drawer
2. **Hero** — Oversized editorial headline + interactive 3D computational network (`ComputationalNetwork`) with WebGL/low-power SVG fallback
3. **About** — Positioning statement, core motto, academic specification card, 4 engineering pillars
4. **Experience** — Verified internship timeline (YsecIT Softwares India Private Limited, May–July 2026)
5. **Projects** — Asymmetric showcase for FOCUSGUARD, KAAVAL, MEMORA, LIFEGRAPH AI, and CURVEGUARD AI with Quick-View modal and dedicated `/projects/[slug]` case-study routes
6. **Achievements** — 2× State Hackathon Winner monument, ₹50,000 prize highlight, full verified award cards
7. **Competitive Programming** — Latest user-confirmed LeetCode statistics (**600** solved, **1802** contest rating)
8. **Skills** — Interactive category filter with direct links to project case studies (no arbitrary percentage bars)
9. **Certifications** — Six verified 2025 credentials
10. **Education, Community & Languages** — CIT academic timeline, verified memberships, discrete language proficiency indicators
11. **Contact** — Validated mailto-dispatch form, email copy action, social links, resume slot
12. **Footer** — Monogram, navigation, social links, dynamic copyright, back-to-top

## Centralized Content Files

All portfolio content lives in typed modules inside `src/data/`:

- `src/data/profile.ts` — identity, hero copy, academic snapshot, resume flag, SEO metadata
- `src/data/projects.ts` — featured projects, implemented vs. conceptual scope, repo/demo URLs
- `src/data/achievements.ts` — awards & prizes
- `src/data/coding.ts` — LeetCode stats (`problemsSolved: 600`, `contestRating: 1802`, `profileUrl`)
- `src/data/skills.ts` — skill categories & project links
- `src/data/certifications.ts` — 2025 credentials
- `src/data/experience.ts` — internship experience
- `src/data/education.ts` — education, community memberships, languages
- `src/data/social.ts` — verified social links

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Contact Form & Database (`POST /api/contact`)

The **Connect / Send a Message** form validates inputs on both client and server, persists submissions to a **LibSQL / SQLite database** (`@libsql/client`), checks a hidden honeypot field, applies per-IP rate limiting, and then opens an **RFC 6068** percent-encoded `mailto:` draft (`%20` spaces and `%0D%0A` CRLF line endings instead of `+` signs from `URLSearchParams`) with fallback **Open Mail Draft Again** and **Copy Full Message** controls.

- **Local development / local server:** Automatically stores rows in `./data/contact.db` (excluded from Git via `.gitignore`).
- **Vercel serverless production:** Add a free [Turso](https://turso.tech/) database and set these environment variables in Vercel (see `.env.example`):
  - `TURSO_DATABASE_URL`
  - `TURSO_AUTH_TOKEN`
- **Reading stored inquiries (`GET /api/contact`):** Disabled (`403 Forbidden`) by default. Set `CONTACT_ADMIN_TOKEN` and pass `Authorization: Bearer <token>` to inspect saved rows safely.

## Completing Pending Assets & Links

1. Place `Sharan_Krishna_Resume.pdf` in `public/resume/Sharan_Krishna_Resume.pdf` (and optionally `reference/`), then set `resumeAvailable: true` in `src/data/profile.ts`.
2. Add verified GitHub repository URLs and live demo URLs in `src/data/projects.ts`.
3. Add your verified LeetCode profile URL in `src/data/coding.ts`.
4. Drop real project screenshots, award photos, and certificate scans into `public/images/projects/`, `public/images/achievements/`, and `public/images/certificates/`.

## GitHub Push Instructions (Requires Your Approval)

This repository is initialized locally with **no push performed automatically**. When ready:

```bash
git remote add origin https://github.com/sssharankrishna-ops/sharan-portfolio-v2.git
git branch -M main
git push -u origin main
```

## Vercel Deployment Instructions (Requires Your Approval)

1. Push the repository to `https://github.com/sssharankrishna-ops/sharan-portfolio-v2`.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import `sssharankrishna-ops/sharan-portfolio-v2` (do **not** overwrite the old `sharan-portfolio` project).
4. Framework Preset: **Next.js** (build command: `npm run build`, output: `.next`).
5. Deploy and verify `profile.siteUrl` in `src/data/profile.ts` matches the assigned Vercel domain (used for canonical URL, Open Graph, `sitemap.xml`, and `robots.txt`).
