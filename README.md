# Ali Raza — Portfolio

A premium futuristic developer portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **MUI v6**, **GSAP**, **Framer Motion**, **Three.js + React Three Fiber**, **Lenis**, and **Tailwind CSS**.

Designed to feel like an Apple / Awwwards product: cinematic, dark, glassmorphic, with high-FPS animations.

---

## Quick start

```bash
# 1. Install
npm install

# 2. Dev server
npm run dev

# 3. Production build
npm run build && npm start
```

Then drop the actual CV at `public/Ali_Raza_CV.pdf` (replacing the placeholder file).

---

## Structure

```
src/
├── app/                     # App Router entry
│   ├── layout.tsx           # Root: fonts, providers, navbar, footer, cursor, preloader
│   ├── page.tsx             # Composes all sections
│   ├── providers.tsx        # MUI + Lenis providers
│   └── globals.css          # Base styles, aurora, noise, reduced motion
├── components/
│   ├── layout/              # Navbar, Footer, ScrollProgress
│   ├── ui/                  # Reusable primitives (GlassCard, MagneticButton, Counter, …)
│   ├── sections/            # Hero, About, Projects, Experience, TechStack, Testimonials, Contact
│   └── three/               # HeroScene, TechSphere (R3F)
├── hooks/                   # useLenis, useMagnetic, useReveal, useMousePosition
├── lib/                     # theme, gsap, constants, cn
├── data/                    # projects, experience, skills, testimonials
└── types/                   # shared TS types
```

---

## What's included

**Sections**
- Hero — fullscreen R3F scene with floating distorted icosahedra, mouse-reactive camera, GSAP timeline reveal, parallax, CTA buttons (Projects / Resume / Contact).
- About — glass skill cards, animated counters, scroll-reveal.
- Projects — GSAP-pinned horizontal scroll, project modal previews with techstack + highlights.
- Experience — vertical timeline with scrub-animated accent line and education cards.
- Tech Stack — 3D rotating Three.js sphere of technologies + responsive grid.
- Testimonials — infinite auto-scrolling glass carousel with edge fades.
- Contact — animated form (mailto fallback, ready to wire to Resend/SendGrid), social links, availability.

**System**
- Lenis smooth scrolling (synced with GSAP ScrollTrigger).
- Custom cursor (mix-blend-difference, hover-state ring).
- Animated preloader with progress bar.
- Scroll progress bar (spring-tracked).
- Magnetic buttons.
- Glassmorphism + aurora backdrop + noise overlay.
- `prefers-reduced-motion` respected.
- Mobile-safe: cursor disabled on touch, navbar collapses, horizontal scroll falls back to native scroll.

**Performance / SEO / a11y**
- SSR-safe Three.js (`dynamic({ ssr: false })`).
- Code-split heavy 3D scenes.
- Self-hosted Google Fonts via `next/font` (Inter, Space Grotesk, JetBrains Mono).
- Metadata + Open Graph + viewport.
- Strict TypeScript + ESLint.

---

## Editing content

All content is data-driven — edit:

- `src/data/projects.ts` — your projects
- `src/data/experience.ts` — career + education
- `src/data/skills.ts` — skill groups, orbit, counters
- `src/data/testimonials.ts` — testimonials
- `src/lib/constants.ts` — email, links, navigation

---

## Wiring the contact form

`src/components/sections/Contact.tsx` currently falls back to the user's mail client. To use a real backend:

1. Create `src/app/api/contact/route.ts` with a `POST` handler.
2. In `onSubmit`, `fetch('/api/contact', { method: 'POST', body: JSON.stringify(...) })`.
3. Use Resend / SendGrid / Mailgun on the server.

---

## Deploy

The app is deployment-ready for **Vercel** (zero config). Push to GitHub → import in Vercel → done.

```bash
# or Netlify / any Node host
npm run build
npm run start
```

---

## Notes

- Replace `public/Ali_Raza_CV.pdf.placeholder.txt` with your real `Ali_Raza_CV.pdf`.
- Replace placeholder testimonials in `src/data/testimonials.ts` with real quotes.
- Project cards don't depend on cover images — they're built from gradients keyed off `project.accent`. Add real cover images and reference them if you want.

Built with care. Performance, accessibility, and motion all matter equally.
