# Performance & Accessibility Report — Sharan Portfolio V2

## Verified Measurements (Production Build)

Built with Next.js `15.5.31` (`npm run build`), TypeScript `5.8.3` (`npm run typecheck`), ESLint (`npm run lint`):

- **TypeScript:** 0 errors
- **ESLint:** 0 warnings, 0 errors
- **Static Prerendering:** 11/11 routes generated statically

| Route | Size | First Load JS | Rendering |
| --- | --- | --- | --- |
| `/` | `30.5 kB` | `190 kB` | Static (`○`) |
| `/projects/focusguard` | `185 B` | `111 kB` | SSG (`●`) |
| `/projects/kaaval` | `185 B` | `111 kB` | SSG (`●`) |
| `/projects/memora` | `185 B` | `111 kB` | SSG (`●`) |
| `/projects/byte2beat` | `185 B` | `111 kB` | SSG (`●`) |
| `/sitemap.xml` | `128 B` | `103 kB` | Static (`○`) |
| `/robots.txt` | `128 B` | `103 kB` | Static (`○`) |
| `/icon.svg` | `0 B` | `0 B` | Static (`○`) |

### Performance Engineering Applied

- Dynamic `next/dynamic` import with `ssr: false` for the Three.js / React Three Fiber 3D hero scene so the WebGL bundle never blocks initial HTML or non-hero routes.
- Automatic SVG fallback (`HeroFallbackVisual`) on mobile screens, low-power devices (`hardwareConcurrency <= 2` or `deviceMemory <= 2`), `prefers-reduced-motion`, or WebGL errors via `WebGLErrorBoundary`.
- Zero unoptimized external images or heavy bitmap assets; crisp vector architectural schematics keep payloads light.
- `next/font/google` self-hosts `Inter`, `Space Grotesk`, and `JetBrains Mono` with `display: "swap"` to prevent invisible text and layout shift.

## Accessibility Checklist Implemented

- Semantic landmarks (`<header>`, `<nav>`, `<main id="main-content">`, `<section>`, `<article>`, `<footer>`)
- Skip-to-content link (`sr-only focus:not-sr-only`)
- Keyboard focus-visible outlines (`2px solid #62E6FF`, `3px` offset)
- `aria-current`, `aria-expanded`, `aria-controls`, `aria-modal`, `role="tablist"` / `role="tab"` / `aria-selected`, and `aria-invalid`
- Escape-key dismissal for mobile menu and project quick-view modal
- `<MotionConfig reducedMotion="user">` + explicit CSS `@media (prefers-reduced-motion: reduce)` handling
- High-contrast text palette (`#F4F6F8` on `#101114` ≈ 17.6:1; `#A5B6C8` on `#101114` ≈ 8.9:1; `#929BA8` on `#101114` ≈ 6.5:1; `#62E6FF` on `#101114` ≈ 12.2:1)
- Custom desktop cursor enabled strictly for `(pointer: fine)` and disabled under reduced motion

## Lighthouse & Responsive Testing Notes

- Automated Lighthouse scores were **not** executed in this headless CLI environment, so no synthetic/estimated Lighthouse numbers are claimed.
- Before final public launch, run Chrome DevTools Lighthouse (Mobile & Desktop) against the running app (`npm run build && npm run start`) and visually inspect breakpoints `1920px`, `1440px`, `1024px`, `768px`, `390px`, and `360px` to verify target scores (Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+).
