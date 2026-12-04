# Premkumar V — Portfolio

A custom portfolio for **Premkumar V**, a Java Full Stack Developer focused on backend systems and applied AI. Built from scratch with React, TypeScript and Framer Motion — no template, no page builder.

Live sections: Hero · About · Experience · Projects (3 dossiers) · Skills · Coding (LeetCode) · Education · Contact.

---

## Stack

| Layer      | Choice                                      |
| ---------- | ------------------------------------------- |
| Framework  | React 18 + TypeScript 5.6                   |
| Build      | Vite 5                                      |
| Styling    | Tailwind CSS 3.4 + hand-written CSS layer    |
| Motion     | Framer Motion 11 + CSS keyframes             |
| Routing    | React Router 6                              |
| Icons      | Lucide React                                |
| Type check | `tsc --noEmit`                               |
| Lint       | ESLint 8 + TypeScript, zero warnings allowed |
| Deployment | Vercel or Netlify (configs included)        |

No CSS frameworks beyond Tailwind, no GSAP, no Lenis, no scroll-jacking. Native smooth scrolling is used, and every motion respects `prefers-reduced-motion`.

---

## Local development

Requires Node 20+ (developed on Node 24).

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run lint
npm run build      # type check + production build
npm run preview    # serve the production build
```

---

## Structure

```
src/
  animations/     shared easing + variants
  components/     Navbar, Footer, cursor, heatmap, project art, shared UI
  context/        intro/preloader state
  data/           all editable content (profile, projects, skills, education, LeetCode)
  hooks/          document metadata, active section, media queries
  pages/          HomePage, ProjectPage (lazy), NotFoundPage
  sections/       one component per home-page section
  styles/         design tokens, utilities, reduced-motion rules
public/
  images/         profile photo, college logos, dashboard capture
  favicon.svg
  og-image.png    1200×630 social card
  robots.txt
```

All copy and facts live in `src/data/`. Components contain layout and motion only, so content can be updated without touching JSX.

---

## Editing content

| File                       | Controls                                                    |
| -------------------------- | ----------------------------------------------------------- |
| `src/data/profile.ts`      | Name, role, summary, email, socials, stats, resume behaviour |
| `src/data/projects.ts`     | Three featured dossiers, architecture, status, links, accent |
| `src/data/otherProjects.ts`| Secondary project cards                                     |
| `src/data/skills.ts`       | Skill groups, proficiency labels and evidence text          |
| `src/data/education.ts`    | Degrees, institutions, scores, coursework                   |
| `src/data/leetcode.ts`     | Verified LeetCode snapshot + calendar data                  |
| `src/data/navigation.ts`   | Navbar/footer labels and section IDs                        |

### Resume behaviour

`profile.resumeUrl` is intentionally empty. The previous Google Drive link returns **404 / file does not exist**, so shipping it would have been a broken call to action. Until a verified public URL is supplied, the hero and contact card render **Request resume**, which opens a pre-addressed email draft. Set `resumeUrl` to the new link and the UI automatically switches back to **View resume**.

### Featured project status

- `infosys-springboard` is verified against its public repository.
- `payflow` and `cloudpilot` have no public repository yet. Their dossiers are explicitly labelled **Source verification pending** and describe design intent only. Add `repoUrl`/`demoUrl` values when available; the UI already supports them.

---

## Data integrity

Nothing on the site is invented. Verified values were taken from public sources on **4 December 2026**:

- LeetCode: 238 solved (78 easy / 136 medium / 24 hard), rank 718,988, 149 submissions in the 12-month window, 62 active days, 41-day computed streak, Java/C++/MySQL/Python split.
- Academics: CGPA 8.21/10, HSC 83%, SSLC 79.60%.
- Email: `vengateshprem14@gmail.com` (confirmed against the live old site's header).
- Social URLs, repository URLs, the Swiggy demo and college site were HTTP-checked.

The RAG project is described accurately as a retrieval-augmented Q&A chain over PDF text layers — no OCR and no autonomous agents. See `PORTFOLIO_RESEARCH.md` for the full fact table and discrepancy register.

---

## Accessibility and motion

- Landmarks (`header`, `main`, `footer`, `nav`), skip link, visible focus rings.
- Mobile menu: `aria-expanded`, `aria-controls`, Escape to close, body scroll lock.
- Form: `noValidate` UI with inline errors tied through `aria-describedby`, and an `aria-live` status region. **The form does not send or store data** — it opens the visitor's email client with a prefilled draft.
- Heatmap cells expose per-day `title` text; the chart has an accessible group label.
- `prefers-reduced-motion`: preloader shortens, transforms and smooth scrolling are disabled, continuous decorative animations stop.

Lighthouse (production build, desktop, 4 Dec 2026): **Accessibility 100, Best Practices 100, SEO 100**. Contrast fixes were applied to small mono labels rather than hiding them, and the navbar logo link now derives its accessible name from its visible content.

---

## Deployment

`vercel.json` and `netlify.toml` are included. Both assume the Vite output directory `dist` and SPA fallback routing.

```bash
npm run build
```

After the first deploy, set the production origin in:

1. `index.html` — `og:image` and `twitter:image` currently use `/og-image.png`; social crawlers need an absolute URL once the domain is known. Add `og:url` at the same time.
2. Google Search Console / any analytics you choose to add.

---

## Pending hand-off items

| Item                        | Status                                                        |
| --------------------------- | ------------------------------------------------------------- |
| Resume URL                  | Waiting for a verified public link; graceful fallback in place |
| PayFlow repository URL      | Not provided; dossier marked pending                          |
| CloudPilot repository URL   | Not provided; dossier marked pending                          |
| Production domain / OG URL  | Unknown until deployment                                      |

---

## Credits

Design and implementation: custom build for Premkumar V. Fonts: Inter, Space Grotesk and JetBrains Mono via Google Fonts. All project descriptions are based on public repositories or the owner's supplied information.
