# Development Notes

Internal notes for whoever maintains this portfolio next. For content editing, start with `README.md`; for the research trail, read `PORTFOLIO_RESEARCH.md` and `WEBSITE_ARCHITECTURE.md`.

---

## Why a rebuild instead of a re-skin

The old site was a Bootstrap single-page layout with a hero image, progress bars and a contact section that did not work. A re-skin would have carried over the same information problems: an incorrect LeetCode URL, conflicting CGPA values, an inflated HSC score, a malformed `mailto:` in the contact card and unverifiable project claims.

The rebuild separates **content** (`src/data`) from **presentation** (sections/components), so facts can be corrected once and every surface updates. It also replaces percentage skill bars with evidenced proficiency labels — "production", "project", "practised", "learning" — because percentages imply a measurement that does not exist.

---

## Design system

- Palette: near-black `#04060c` canvas, layered `#070b14` surfaces, ice-blue accent `#38bdf8`, violet secondary `#8b5cf6`, emerald success.
- Type: Space Grotesk for display, Inter for body, JetBrains Mono for labels and metadata.
- Layout: 12-column shell capped at 1240px, generous section padding, hairline borders at 6–10% white.
- Depth: radial ambient glows, a masked grid, film-grain overlay, 1px inner borders. No drop-shadow stacks on large panels.
- Motion vocabulary: fade-up reveals (24px), masked word reveals in the hero, a magnetic primary CTA, a custom cursor ring, a scroll progress bar, a preloader curtain, a marquee, and a 3D tilt on the code panel. One library (Framer Motion) plus CSS keyframes for ambient loops.

### Animation inventory

| Surface            | Behaviour                                                        |
| ------------------ | ---------------------------------------------------------------- |
| Preloader          | `PREMKUMAR` letter stagger, progress rule, curtain exits upward. Runs once per session (`sessionStorage: pv-intro-seen`). |
| Hero headline      | Words rise from a clipped line, 75ms stagger, after the curtain. |
| Hero code panel    | Pointer-driven `rotateX/rotateY` via springs; disabled for reduced motion. |
| Section reveals    | `whileInView`, once, 24px rise + fade; `Reveal` wrapper.          |
| Nav                | Active-section pill follows scroll; underline grows on hover.     |
| Project cards      | Art panel scales slightly, arrow translates, border warms.        |
| Counters           | Animate only when visible and only to verified values.           |
| Heatmap            | Static data, hover ring per cell; no looping animation.           |
| Page transitions   | Short opacity/translate on route change.                          |
| Cursor             | Dot + trailing ring; ring expands over interactive elements.      |

No animation delays content that is required to understand the page, and all loops stop under `prefers-reduced-motion`.

---

## Routing and rendering

- `/` renders `HomePage` with all sections.
- `/work/:slug` lazy-loads `ProjectPage`; unknown slugs render the 404 view.
- Any other path renders `NotFoundPage`.
- `useDocumentMeta` updates title/description on route change and restores the previous values on unmount.
- The preloader is skipped after the first visit in a session, so internal navigation does not replay it.

---

## Responsive strategy

Breakpoints follow Tailwind defaults. The layouts were checked at **390×680**, **768×1024** and **1440×900**.

Specific decisions:

- The desktop nav collapses below `lg`; the mobile menu is a full-height scrollable sheet with 8 links, socials and availability. At 390px it fits in one viewport with ~29px of scroll headroom for the footer.
- The hero switches from two columns to stacked at `lg`; the floating language chips only appear at `xl` where there is room around the code panel.
- The heatmap is horizontally scrollable inside its card rather than shrinking cells below a usable size. Month labels are sparse and adjacent labels are dropped to avoid collisions.
- The LeetCode dashboard stacks stat tiles two-up on mobile and four-up on desktop.
- Project dossiers switch from a 12-column split to a single column; architecture flow becomes a vertical stack.
- The footer uses a two-column link grid at 390px and the full layout above `md`.

No horizontal page overflow at any tested width (`scrollWidth` ≤ viewport; 381px at a 390px viewport, the 9px coming from the scrollbar).

---

## Accessibility notes

- Skip link targets `#main`.
- Focus is never trapped except in the mobile menu, which closes on Escape and on route selection.
- Decorative glows, grids, grain and marquee dots are `aria-hidden`.
- The custom cursor is purely visual; the native cursor is hidden only on fine pointers, and all controls remain keyboard reachable.
- Form validation messages are programmatically associated; the status message uses `aria-live="polite"`.
- Colour is not the only signal for status: pending dossiers carry a label and explanatory copy, not just an amber dot.
- Contrast targets: body text `text-muted` on `ink-950` is above 4.5:1; small mono labels use 60–70% opacity for hierarchy, with critical labels kept at full `muted`.

---

## Performance notes

- Production build is a single vendor chunk plus a lazy project-page chunk; total JS is modest for a motion-heavy site.
- Images are local and explicitly sized. The profile photo and dashboard capture are the only raster assets of consequence.
- Ambient animation uses transform/opacity only. The grain is one inline SVG data URI, not a video.
- Fonts are loaded with `display=swap` and preconnected. Self-hosting would remove the Google Fonts round-trip if desired.
- The heatmap builds 371 cells from static data with `useMemo`; it does not fetch LeetCode at runtime, so the snapshot is stable and privacy-friendly. Refresh `src/data/leetcode.ts` manually when the profile changes.

---

## Verification log (4 December 2026)

- `npm run typecheck` — clean.
- `npm run lint` — clean, zero warnings.
- `npm run build` — successful production build.
- Browser checks: desktop 1440, tablet 768, mobile 390. No horizontal overflow, no console errors.
- Preloader runs once, then `sessionStorage` gate confirmed.
- Contact validation exercised with empty/invalid input: all three inline errors and `aria-invalid` states appear; valid input opens a prefilled `mailto:` draft.
- Mobile menu opened at 390×680: all sections, socials and availability visible; menu scrolls; body scroll locked.
- Heatmap: 371 cells, 62 active days, month labels DEC→NOV without collisions; day labels align to Mon/Wed/Fri rows.
- 404 route checked directly; project routes checked on mobile and desktop.
- All external URLs HTTP-checked; the old Drive resume link returned 404 and was replaced with the request-email fallback.
- Lighthouse on the production build: **Accessibility 100, Best Practices 100, SEO 100**. Fixes made to reach it:
  - Raised contrast on 9–11px mono labels that sat at 3.3–4.1:1 (About stat hints, Skills counts and disclaimer, Contact location/helpers).
  - Rebuilt the About stats `<dl>` so each wrapper contains only `dt`/`dd`; visual order is handled with flex `order`.
  - Removed the redundant `aria-label` on the navbar wordmark so its accessible name includes the visible "PV" text.
  - Added `public/robots.txt` (Vite's SPA fallback had been serving `index.html` for `/robots.txt`).

---

## Known limitations

- The contact form has no server component. This is intentional and disclosed in the UI; adding a service (Formspree, Resend, a serverless function) would require a privacy note and spam protection.
- PayFlow and CloudPilot are design dossiers without repositories. Their architecture diagrams describe intended boundaries, not deployed behaviour.
- The OG image must be referenced with an absolute URL after deployment.
- The LeetCode snapshot is manual. There is no cron or API call, by design.
- The resume is not downloadable until a new link is supplied.

---

## Safe change checklist

1. Edit content only in `src/data`, unless adding a section.
2. Run `npm run typecheck && npm run lint && npm run build`.
3. Check 390px, 768px and 1440px for overflow.
4. Toggle OS reduced motion and confirm nothing depends on animation to become visible.
5. Re-check both forms of the resume CTA after changing `resumeUrl`.
6. Update `verifiedOn` and the verification log when LeetCode data changes.
