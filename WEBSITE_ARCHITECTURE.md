# Website Architecture & Design System

**Project:** Premkumar V — Portfolio v2
**Stage:** 2 (architecture approved scope)
**Stack:** React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · React Router · Lucide

---

## 1. Product decisions

1. **Rebuild, not re-skin.** The old Bootstrap single page is replaced. Its genuine assets and facts are carried over.
2. **One animation library.** Framer Motion handles reveals, layout, route transitions, hover and counters. CSS keyframes handle ambient background motion. GSAP and Lenis are **deliberately excluded** — native smooth scrolling plus `IntersectionObserver` covers the requirement without a second runtime or scroll-jacking.
3. **Honesty by construction.** Project status is part of the data model (`verified` / `pending` / `design`). The UI renders different framing per status; it is impossible to accidentally present an unverified project as shipped.
4. **Content is data.** Every string, link and number lives in `src/data/*.ts`. Sections are presentation only.
5. **Accessibility first.** `prefers-reduced-motion` is honoured by each animated primitive, not globally disabled after the fact. Skip link, focus-visible rings, focus-trapped mobile menu, semantic landmarks, labelled form errors.

---

## 2. Routes

| Route | Page | Rendering |
|---|---|---|
| `/` | Home (all eight sections) | Eager shell + lazy-feel motion |
| `/work/infosys-springboard` | Infosys RAG dossier | Route-level code split |
| `/work/payflow` | PayFlow dossier (verification pending) | Route-level code split |
| `/work/cloudpilot` | CloudPilot dossier (in development) | Route-level code split |
| `*` | Not found with return link | Static |

Hosting rewrites are included for Vercel (`vercel.json`) and Netlify (`netlify.toml`) so deep links resolve.

---

## 3. Information architecture

```
Home
├── 01 Hero            — headline, intro, CTAs, socials, capability panel
├── 02 About           — portrait, narrative, verified stats, focus areas
├── 03 Experience      — Infosys timeline + self-directed engineering track
├── 04 Projects        — 3 featured dossiers (Infosys, PayFlow, CloudPilot)
├── 05 Skills          — filterable categories, status-labelled
├── 06 Coding          — LeetCode dashboard, heatmap, badges, languages
├── 07 Education       — B.Tech + HSC + SSLC
└── 08 Contact         — validated form, email, resume, socials
Footer
```

Navigation: `Home · About · Experience · Projects · Skills · Coding · Education · Contact` (exact brief order). Certifications omitted by your decision.

---

## 4. Design system

### Colour tokens

| Token | Value | Use |
|---|---|---|
| `ink-950` | `#04060C` | Page background |
| `ink-900` | `#070A12` | Section background |
| `ink-850` | `#0A0E18` | Elevated surface |
| `ink-800` | `#0D1220` | Cards |
| `line` | `rgba(255,255,255,.08)` | Hairlines |
| `text-primary` | `#E9EEF7` | Off-white copy |
| `text-muted` | `#93A0B8` | Secondary copy |
| `accent` | `#38BDF8` | Electric cyan-blue |
| `violet` | `#8B5CF6` | Sparing secondary accent |
| `success` | `#34D399` | Verified status |
| `warning` | `#FBBF24` | Learning / pending |

### Typography

- **Display:** Space Grotesk (600/700), tight tracking `-0.03em`, fluid `clamp()` sizes up to 84px.
- **Body:** Inter (400/500), 16–18px, line-height 1.7.
- **Technical:** JetBrains Mono (400/500), 11–13px, uppercase with wide tracking for labels.

### Surfaces

- Cards: `#0D1220` + 1px `rgba(255,255,255,.08)`, 20–24px radius, inner top highlight.
- Ambient: dual radial glows (cyan top-left, violet bottom-right), masked 1px grid, SVG noise at 3% opacity.
- No stock photography. Project art is generated from CSS/SVG; only genuine assets (portrait, college logos, Blinkit visual) are used as images.

### Motion tokens

| Token | Value |
|---|---|
| `ease-out-expo` | `[0.16, 1, 0.3, 1]` |
| `ease-spring` | stiffness 260, damping 26 |
| Reveal distance | 24px |
| Stagger | 60–80ms |
| Hover | 200–320ms |
| Page transition | 320ms fade + 8px rise |
| Preloader | 1.8s max, skippable, once per session |

---

## 5. Animation inventory

| # | Surface | Technique | Reduced-motion behaviour |
|---|---|---|---|
| 1 | Preloader | Letter stagger → progress line → curtain lift | Static name, 200ms fade |
| 2 | Hero | Word-level clip reveal, floating chips, pointer parallax on grid | Fade only, no parallax |
| 3 | Navbar | Scroll blur, active pill via IntersectionObserver, mobile overlay stagger | Instant state change |
| 4 | Sections | `whileInView` fade-up / clip reveal, once | Immediate visibility |
| 5 | Project cards | Image scale, border glow, badge stagger, arrow slide | Colour change only |
| 6 | Project detail | Route cross-fade, architecture node selection | Instant |
| 7 | Skills | Category filter with layout animation | Instant re-layout |
| 8 | LeetCode | Count-up on view, ring draw, bar growth, heatmap fade | Final values immediate |
| 9 | Cursor | Spring dot + ring, grows on interactive targets | Disabled entirely |
| 10 | Scroll | 2px gradient progress bar | Hidden |

Performance rules: transform/opacity only; `will-change` limited to the cursor and preloader; max one ambient loop visible at a time; 371-cell heatmap animates as a container, not per cell; all routes code-split.

---

## 6. Component tree

```
src/
├── App.tsx                     routing, intro state, page transitions
├── main.tsx
├── styles/index.css            tokens, base, utilities, keyframes
├── context/IntroContext.tsx
├── animations/variants.ts
├── hooks/
│   ├── useActiveSection.ts
│   ├── useDocumentMeta.ts
│   └── useMediaQuery.ts
├── components/
│   ├── CustomCursor.tsx
│   ├── Preloader.tsx
│   ├── ScrollProgress.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Reveal.tsx
│   ├── SectionHeading.tsx
│   ├── SocialLinks.tsx
│   ├── Magnetic.tsx
│   ├── AmbientBackdrop.tsx
│   ├── ArchitectureFlow.tsx
│   ├── ProjectArt.tsx
│   ├── ProjectCard.tsx
│   ├── Counter.tsx
│   ├── Heatmap.tsx
│   └── StatusPill.tsx
├── sections/
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Experience.tsx
│   ├── FeaturedProjects.tsx
│   ├── Skills.tsx
│   ├── Coding.tsx
│   ├── Education.tsx
│   └── Contact.tsx
├── pages/
│   ├── HomePage.tsx
│   ├── ProjectPage.tsx
│   └── NotFoundPage.tsx
└── data/
    ├── profile.ts
    ├── projects.ts
    ├── skills.ts
    ├── leetcode.ts
    ├── education.ts
    └── otherProjects.ts
```

---

## 7. Data contract highlights

### Project

```ts
type ProjectStatus = "verified" | "pending" | "design";

interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  org?: string;
  period?: string;
  status: ProjectStatus;
  statusLabel: string;
  summary: string;
  tags: string[];
  repoUrl?: string;
  architecture: ArchitectureNode[];
  implementation: string[];
  limitations: string[];
  stack: string[];
}
```

- `verified` → green pill, "Verified against source", repo required.
- `pending` → amber pill, "Source verification pending", **no** repo claim, architecture labelled design intent.
- `design` → violet pill, "In development", planned capabilities explicitly separated.

PayFlow and CloudPilot ship as `pending`/`design` dossiers. When you supply repository URLs, only the data file changes — status flips to `verified`, architecture nodes and implementation notes are replaced with real evidence.

### Skill status

- `shipped` — appears in a public repository or the verified internship project.
- `practised` — public practice repository exists.
- `learning` — in progress; visually distinct, never shown as production experience.
- No percentage bars anywhere.

---

## 8. Content locked for Stage 4

| Item | Value | Source |
|---|---|---|
| CGPA | 8.21 / 10 | Your confirmation |
| HSC | 83% | Your confirmation |
| Email | `mailtovengateshprem14@gmail.com` | Your confirmation |
| LinkedIn | `linkedin.com/in/premkumarvdev` | Your confirmation |
| LeetCode | 238 · 78/136/24 · rank 718,988 · 41-day streak | Live API, 4 Dec 2026 |
| Languages | Java 222 · C++ 13 · MySQL 4 · Python 3 | Live API |
| Infosys dates | Nov 2024 – Jan 2025, remote | Your brief |
| Resume | Existing Drive link, flagged as temporary | Stage 1 audit |

---

## 9. SEO & performance plan

- Semantic `main`/`section` with labelled headings, one `h1` per route.
- Static meta in `index.html` + per-route title/description updates.
- Open Graph + Twitter cards, branded OG image, SVG favicon, `Person` JSON-LD.
- Lazy-loaded images with explicit dimensions; zero autoplay video.
- Preconnect to Google Fonts only; `font-display: swap`.
- Vite manual chunk for `framer-motion` to keep the entry lean.
- Measured Lighthouse run in Stage 5 — no scores claimed before measurement.

## 10. Testing plan (Stage 5)

TypeScript `--noEmit`, ESLint, production build, dev server, route crawl, link audit, keyboard tab pass, mobile breakpoints (375 / 768 / 1440), reduced-motion emulation, form validation matrix, console/network error check, image 404 check, content verification against this document.
