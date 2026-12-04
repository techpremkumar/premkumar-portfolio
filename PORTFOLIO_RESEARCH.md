# Portfolio Research — Premkumar V

**Research date:** 4 December 2026
**Prepared by:** Engineering research pass (Stage 1)
**Rule applied:** Nothing below is inferred as fact unless a source is cited. Unverifiable claims are marked **UNVERIFIED** and excluded from the build until confirmed.

---

## 1. Sources inspected

| Source | URL | Access result |
|---|---|---|
| GitHub profile | https://github.com/techpremkumar | Accessible (HTML + REST API) |
| GitHub repositories (39 public) | https://api.github.com/users/techpremkumar/repos | Accessible |
| Existing portfolio repository | https://github.com/techpremkumar/PORTFOLIO-PREM- | Accessible (full file tree) |
| Existing portfolio source | `index.html`, `assets/js/main.js`, `assets/css/style.css` | Read |
| Existing portfolio deployment | https://starlit-kashata-8090c2.netlify.app/ | Live, HTTP 200 |
| Infosys Springboard repository | https://github.com/techpremkumar/infosys-Springboard | Accessible, README + `QueryBot.py` read |
| LeetCode profile | https://leetcode.com/u/Premkumar1810/ | GraphQL API accessible (live stats retrieved) |
| LinkedIn profile | https://www.linkedin.com/in/premkumarvdev/ | **Blocked — HTTP 999** (bot protection) |
| PayFlow repository | — | **NOT FOUND** |
| CloudPilot repository | — | **NOT FOUND** |

---

## 2. GitHub profile findings

- **Username:** `techpremkumar`
- **Public repositories:** 39
- **Profile bio (current):** "Hi, I'm Prem Kumar! 🔹 Machine Learning Enthusiast | Recent Intern at Slashmark 🔹 Projects: Worked on exciting ML projects, diving deep into data"
- **Profile website field:** `https://starlit-kashata-8090c2.netlify.app/`
- **Profile LinkedIn field:** `https://www.linkedin.com/in/premkumarv93/` (does **not** match the `premkumarvdev` URL supplied in the brief)

### Active engineering repositories (recently updated)

| Repository | Language | Last push | Notes |
|---|---|---|---|
| `PORTFOLIO-PREM-` | CSS/HTML | 29 Nov 2026 | Single-page portfolio, no framework |
| `infosys-Springboard` | Jupyter Notebook / Python | 30 Nov 2026 | Internship learning record + Streamlit RAG app |
| `MicroserviceTutorials-Final` | Java | 18 Nov 2026 | Spring Boot microservices, MySQL, Eureka, OpenFeign, Gateway |
| `SpringBootBackend` | Java | 20 Nov 2026 | Spring Boot practice |
| `Spring-Security` | Java | 15 Nov 2026 | Spring Security practice |
| `Spring-Mvc` | Java | 10 Nov 2026 | Spring MVC practice |
| `ORM-and-Hiberanae` | Java | 22 Nov 2026 | Hibernate/ORM practice |
| `Design-Patterns` | Java | 23 Nov 2026 | Design pattern practice |
| `System-Design-LLD` | — | 26 Nov 2026 | LLD notes |
| `Loggingusing4J` | Java | 20 Nov 2026 | Log4j practice |
| `Linux-Commands` | — | 20 Nov 2026 | Linux/DevOps practice |
| `Simple-WebApp-Cors` | Java | 24 Nov 2026 | CORS practice |
| `swiggy-clone-page` | HTML | 1 Dec 2026 | Deployed: https://swiggy-clone-page.vercel.app |
| `POWER-BI-VISUALIZATION` | — | 11 Sep 2024 | Blinkit Power BI dashboard (README says "BLINK IT COMPANY DATA VISUALIZATION", Aug–Sep 2024) |

### PayFlow / CloudPilot status — **BLOCKER**

- `https://api.github.com/search/repositories?q=payflow+user:techpremkumar` → **0 results**
- `https://api.github.com/search/repositories?q=cloudpilot+user:techpremkumar` → **0 results**
- Neither repository appears anywhere in the 39 public repositories.

**Consequence:** The detailed PayFlow and CloudPilot stacks, features and architectures in the brief **cannot be verified**. The existing portfolio itself labels PayFlow only as *"In progress"* with a placeholder image and no link. Per the brief's rules, these two projects cannot be presented as implemented work until source code or repository URLs are supplied. Options are listed in §9.

---

## 3. Existing portfolio — technical audit

### What exists

- A **single-page static site**: one `index.html` (32 KB), one custom stylesheet (`assets/css/style.css`, 36 KB), one script (`assets/js/main.js`, 3.4 KB).
- Template lineage: BootstrapMade-style "MyResume" layout, heavily restyled. Vendored Bootstrap 5, Boxicons, Remixicon, Icofont, Typed.js, Isotope, Waypoints, Owl Carousel, VenoBox, MDB.
- Sections present: Hero, About, Education, Projects, Technical Stack, 31-chapter "Java Full Stack Learning Roadmap" (YouTube timestamp links), Certifications & Learning, Coding Profiles, Contact.
- Heavy media assets: `binary_rain.mp4` (7.4 MB), two `tunnel` GIFs (6.5 MB each), plus ~20 project screenshots.
- **Preserve:** personal photo (`assets/img/about/prem pic.jpg`), college logos (`assets/img/education/`), Swiggy/coffee/dashboard screenshots, resume Google Drive link, and the general brand voice.

### Defects found (must fix in rebuild)

1. **Wrong LeetCode URL** — site links `https://leetcode.com/u/yzbl3ZoANj/`; the verified profile is `https://leetcode.com/u/Premkumar1810/`.
2. **No project detail pages/overlays** — PayFlow is a text-only "In progress" card; no architecture, lifecycle, or evidence views.
3. **Outdated/conflicting CGPA** — site says "8.13 / 10 (through 6th semester)"; brief says 8.21/10.
4. **HSC score conflict** — site says 83.5%; brief says 83%.
5. **Certifications have no titles, dates or verification links** — only provider names (NPTEL, IBM, NASSCOM, Accenture, Oracle, Infosys) with an explicit disclaimer that details are unavailable.
6. **Non-functional contact form** — no form exists; only `mailto:` links.
7. **Performance liabilities** — 7 MB autoplay video + 13 MB of GIFs, no code splitting, no reduced-motion support, no lazy animation strategy.
8. **Stale content** — "graduate" phrasing despite a 2022–2026 programme; roadmap section consumes a large share of the page without being a portfolio differentiator.
9. **No SEO image/OG image**, no structured data, no favicon set beyond a logo PNG.
10. **Accessibility gaps** — decorative video not fully neutralised, generic alt text, no skip link.

---

## 4. Infosys Springboard — verified implementation

**Repository:** https://github.com/techpremkumar/infosys-Springboard (MIT, created 28 Jan 2025)
**Stated duration in brief:** Nov 2024 – Jan 2025, remote. *The repository does not independently state the internship dates; treat dates as user-supplied.*

### Files that exist

```text
project infosys/
  QueryBot.py              6,780 bytes
  requirements.txt         4,604 bytes
  .env.example
infosys Internship/
  InfosysRAG-main/number4.ipynb
  linear and logistic/NUMBER1.ipynb
  infosys DT-RF/number2.ipynb
  infosys Translation BOt/number3.ipynb
  infosys Pract/number0.ipynb
  quick view/              Chrome extension (Mammoth.js DOCX text extraction)
```

### Verified `QueryBot.py` pipeline

1. Streamlit UI with multi-PDF upload.
2. `PyPDFLoader` extracts each uploaded PDF to a temp directory.
3. `RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=20)`.
4. `HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")` → **384-dimension** vectors.
5. Pinecone serverless index, **cosine** metric, AWS region from env.
6. `langchain_google_genai.ChatGoogleGenerativeAI(model="gemini-pro", temperature=0.7, top_p=0.85, max_tokens=500)`.
7. `RetrievalQA` chain (`chain_type="stuff"`) with a grounded prompt instructing the model not to fabricate.

### Honest caveats to carry into the site

- The README explicitly calls this an **educational prototype, not a medical device**, and states a clean end-to-end run has **not** been verified as part of the README update.
- The RAG **notebook** uses a **YOLOv9 research paper** PDF, not healthcare data. The healthcare framing comes from the Streamlit app's medical prompt, not from a clinical dataset.
- No AI "agents" are implemented in this repository — it is a retrieval-augmented Q&A chain, not an agent framework. The brief's title should describe **RAG document intelligence**, with "AI agents" omitted unless evidence is supplied.
- No OCR library (`pytesseract`, etc.) appears in the code; extraction is text-layer PDF parsing. The brief's "OCR" claim is **UNVERIFIED** and should be replaced with "PDF text extraction".
- No tests, no CI, no screenshots in the repo.

---

## 5. LeetCode — live verified data

Retrieved from `https://leetcode.com/graphql` on 4 Dec 2026 for user `Premkumar1810`.

| Metric | Brief value | Live API value | Status |
|---|---|---|---|
| Total solved | 238 | **238** | ✅ Confirmed |
| Easy | 78 | **78** | ✅ Confirmed |
| Medium | 136 | **136** | ✅ Confirmed |
| Hard | 24 | **24** | ✅ Confirmed |
| Global rank | 722,474 | **718,988** | ⚠️ Changed (live delta) |
| Badges | 3 | **3** (50 Days Badge 2026, 50 Days Badge 2024, Oct LeetCoding Challenge) | ✅ Confirmed |
| Submissions (1 yr) | 149 | **149** | ✅ Confirmed from calendar |
| Active days | 62 | **62** | ✅ Confirmed from calendar |
| Max streak | 46 days | **41 days** (computed inside calendar window 3 Aug – 3 Dec 2026) | ⚠️ Conflict |
| Languages | Java, C, C++ | **Java 222, C++ 13, MySQL 4, Python 3** | ❌ No C submissions |

- Calendar window: **2026-08-03 → 2026-12-03** (122 days), 62 active days.
- A 46-day streak can exist if it spans outside the 12-month calendar boundary, but it is not provable from the API payload. The site will show **41 days (verified from API)** unless the screenshot is supplied to override it.
- No contest rating is available or claimed.

---

## 6. Supporting projects — evidence

| Project | Repository | Evidence | Verdict |
|---|---|---|---|
| Swiggy landing page | `swiggy-clone-page` | Full source, README, live Vercel deployment | ✅ Publish with demo link |
| Swiggy landing page (old) | `swiggy-Landing-page` | README only, 8.6 MB of images | ⛔ Superseded — use `swiggy-clone-page` |
| Blinkit Power BI dashboard | `POWER-BI-VISUALIZATION` | README, `github visual.png`, `project.pdf` | ✅ Publish (link to repo/image) |
| Coffee Shop Sales dashboard | `ERIC-COFEE-SHOP-SALES-` | `.pbix`, `.xlsx`, README, MIT | ✅ Publish |
| Smart Vehicle Compliance / fake plate | `Smart-Vehicle-Compliance-System-...` and `fake-number-plate-dedectdioni` | `exp.py`, `number_plate.py`, model, plates, results xlsx, architecture doc in newer repo | ✅ Publish with repo link |

Note: `POWER-BI-VISUALIZATION`'s README inconsistently says "Blink IT" and describes "anonymized IT company data". The dashboard is described as a Blinkit retail visualization. Page copy will say "Blinkit sales dashboard" and link the repository; no invented KPIs.

---

## 7. Certifications — **NO EVIDENCE AVAILABLE**

The existing site lists six providers (NPTEL, IBM, NASSCOM, Accenture, Oracle, Infosys Springboard) with **no certificate titles, dates, or verification URLs**, plus an on-page disclaimer. No credential files, Credly links, or PDFs were found in the repositories.

**Therefore:** the Certifications section will show only what the user supplies. Until then it will render an honest "credentials available on request / verification links pending" state rather than fabricated certificates.

---

## 8. Discrepancy register (decisions needed)

| # | Item | Brief says | Existing site / verified source says | Proposed resolution |
|---|---|---|---|---|
| 1 | LinkedIn | `/in/premkumarvdev/` | GitHub + portfolio use `/in/premkumarv93/`; both blocked from scraping | Ask which is canonical |
| 2 | CGPA | 8.21/10 | 8.13/10 through 6th semester | Ask for latest official result |
| 3 | HSC % | 83% | 83.5% | Ask which is correct |
| 4 | LeetCode username | `Premkumar1810` | Old site links `yzbl3ZoANj` | Use `Premkumar1810` (verified live) |
| 5 | Max streak | 46 days | 41 days computable | Use 41 or supply screenshot |
| 6 | LeetCode languages | Java, C, C++ | Java, C++, MySQL, Python3 | Show verified languages |
| 7 | PayFlow source | Detailed stack/features | No repository exists | Need repo URL or mark "in development" |
| 8 | CloudPilot source | Detailed stack/features | No repository exists | Need repo URL or mark "in development" |
| 9 | Infosys OCR claim | OCR | No OCR code; text-layer extraction | Use "PDF text extraction" |
| 10 | Infosys "AI agents" | AI agents | RetrievalQA chain only | Use "RAG pipeline" |
| 11 | Email | not specified | `mailtovengateshprem14@gmail.com` in old site | Confirm before publishing |
| 12 | Certifications | Actual credentials | None available | Need titles/dates/links |
| 13 | Resume | View Resume | Google Drive link in old site | Reuse if still current |

---

## 9. Build plan implications

1. **Stack:** React 18 + TypeScript + Vite + Tailwind CSS v3 + Framer Motion + Lucide. GSAP ScrollTrigger is *not* needed — Framer Motion's `whileInView` plus a small IntersectionObserver hook covers every required scroll effect, and one animation library avoids duplicated responsibilities. Lenis is optional; native `scroll-behavior: smooth` with an offset-aware anchor handler is sufficient and lighter.
2. **Content layer:** `src/data/*.ts` for profile, projects, skills, LeetCode, education, certifications, social links. Components contain zero hard-coded copy.
3. **Architecture per project:** hand-built SVG/CSS node diagrams with hover/focus descriptions, an animated flow path, and *implemented vs planned* status tags — honest by design.
4. **Project depth:** PayFlow and CloudPilot detail views will carry a visible "Development dossier — implementation not publicly available" status until code is provided. Their architecture diagrams will be labelled **design intent**, not "implemented".
5. **LeetCode:** static verified snapshot (238 / 78 / 136 / 24, rank 718,988, 3 badges, 62 active days, 149 submissions, 41-day computed streak) with a source-date stamp, an optional client-side live refresh via a serverless proxy, and a full-year activity heatmap generated from the API calendar.
6. **Accessibility:** `prefers-reduced-motion` honored at the animation-primitive level; skip link; focus-visible rings; semantic landmarks; modal focus trap; form `aria-live` feedback.
7. **Performance:** no autoplay video, no multi-MB GIFs; CSS/SVG backgrounds; route-level code splitting for project pages; `loading="lazy"` + `decoding="async"` on all imagery.
8. **Deployment:** static build deployable to Vercel/Netlify; contact form via `mailto:` fallback plus an optional Formspree/Web3Forms endpoint configured through env.

---

## 10. Facts cleared for publication

- Name, title, college, degree, programme years, city (Chennai, Tamil Nadu).
- LeetCode totals, difficulty split, badge names, rank, submissions, active days, language split (live snapshot).
- Infosys Springboard repository contents, stack, RAG pipeline, and prototype disclaimer.
- Swiggy clone, Blinkit dashboard, Coffee Shop dashboard, Smart Vehicle repos and their stacks.
- GitHub username and repository links.
- Education institutions: Panimalar Engineering College; Guru Gnana Sambandar Mission Matriculation Higher Secondary School (Mayiladuthurai).

## 11. Facts blocked from publication

- PayFlow implemented features, metrics, testing evidence.
- CloudPilot implemented features, MCP/agent internals.
- Any certification title, date, or verification URL.
- CGPA 8.21, HSC 83%, unless confirmed.
- "OCR" and "AI agents" in the Infosys project.
- Production metrics, compliance claims, Lighthouse scores (to be measured, not claimed).
- Any deployment URL other than the existing Netlify site and the verified Swiggy Vercel demo.
