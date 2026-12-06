# Prasad Gaikawada — Developer Portfolio

Personal engineering portfolio for **Prasad Gaikawada**, built with React 19, TypeScript, Tailwind CSS v4, Three.js, and Framer Motion. Every project, skill, visual asset, and journey milestone is grounded directly in verified source repositories and hardware prototypes.

## Architecture & Technologies

- **Core Stack**: React 19, TypeScript (strict mode), Vite 6, Tailwind CSS v4
- **3D & WebGL**: Three.js (`HeroWorkbench3D.tsx`) with clamped DPR (`<= 2`), procedural `CanvasTexture` PCB die, instanced orbital signal nodes (single draw call), `webglcontextlost`/`webglcontextrestored` recovery, and explicit GPU geometry/material/texture disposal
- **Motion & Effects** (implemented with restraint and full `prefers-reduced-motion` + user pause support):
  - **Object Click Momentum & 3D Page Flythrough**: Interactive 3D centerpiece responding to pointer drag, click impulse decay, and scroll-depth camera interpolation
  - **Liquid Cursor Reveal**: Smooth `rAF`-interpolated radial `clip-path` schematic lens in the Hero workbench card (with accessible `"Inspect schematic"` toggle)
  - **3D Cylinder Carousel & 3D Product Flip**: Interactive 6-project cylindrical stage paired with a 180-degree CSS 3D architecture flip card (`grid-area: 1 / 1` alignment + `inert` hidden face)
  - **Particle Disintegration**: HTML5 Canvas portrait sampler (`ParticlePortrait.tsx`) reading source pixels once on load, scattering on click/hover, and reforming with spring damping
  - **Clip-Path Reveal & Genie Scroll**: CSS `@keyframes` `clip-path` image reveals and compositor-only scroll-timeline card scaling (`@supports ((animation-timeline: view()) and (animation-range: entry))`)
- **Accessibility & UX**:
  - Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), skip-to-content link, and high-contrast `:focus-visible` outlines
  - Native `<dialog>` case-study modal (`showModal()`, `closedby="any"` + pointer light-dismiss fallback, `overscroll-behavior: contain`)
  - `<MotionConfig reducedMotion="user">` plus a navbar `Pause motion` / `Play motion` toggle (WCAG 2.2.2)
  - Blur-time contact form validation (`ContactSection.tsx`) with clipboard copy feedback via `aria-live="polite"`

## Project Structure

```text
├── index.html                        # Document metadata, Open Graph, Twitter & Person JSON-LD
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── images/                       # Verified portrait & project screenshots
├── src/
│   ├── App.tsx                       # Root layout wrapped in MotionConfig reducedMotion="user"
│   ├── index.css                     # Design tokens, 3D flip, Genie Scroll, dialog & focus rules
│   ├── hooks/
│   │   └── useMotionPreference.ts    # OS prefers-reduced-motion + manual pause toggle
│   ├── data/
│   │   ├── profile.ts                # Verified developer identity, narrative & social links
│   │   ├── projects.ts               # 28 verified projects across 6 categories
│   │   ├── skills.ts                 # 8 evidence-backed skill categories
│   │   └── journey.ts                # 4-stage development progression
│   └── components/
│       ├── Navbar.tsx
│       ├── HeroSection.tsx
│       ├── HeroWorkbench3D.tsx
│       ├── FeaturedProjectsSection.tsx
│       ├── ProjectArchiveSection.tsx
│       ├── ProjectModal.tsx
│       ├── SkillsSection.tsx
│       ├── AboutSection.tsx
│       ├── ParticlePortrait.tsx
│       ├── JourneySection.tsx
│       ├── ContactSection.tsx
│       └── Footer.tsx
└── vite.config.ts                    # Manual vendor chunking (three-vendor, motion-vendor)
```

## Setup & Execution

### Prerequisites
- Node.js 18+ (tested with Node v22.17.0 and npm 10.9.2)

### Install & Run Locally

```bash
npm install
npm run dev
```

### Type-Check & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Notes & Scope Boundaries

- **Static Contact Dispatch**: Because this portfolio runs purely client-side with no exposed third-party API keys or backend relay, the contact form composes a pre-filled `mailto:` dispatch and offers one-click clipboard copy for both the email address and structured inquiry brief.
- **Honest Project Statuses**: Projects in the archive are labeled accurately as `Complete`, `Academic Flagship`, `Prototype`, or `In Progress` based on their inspected codebase state.
