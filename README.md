# ADTYBMA — Aditya Bimandaru Interactive Portfolio

Personal portfolio website for **ADTYBMA (Aditya Bimandaru)** — *Technology & Digital Innovation*, engineered for static hosting and automated deployment on **https://adtybma.github.io**.

> **"Building Technology. Connecting Innovation. Solving Real-World Problems."**

---

## Key Features

- **Interactive Awakening & Motion System**: Eyelid wake-up intro (`Sleep` / `Wake up` replayable from the footer), cursor-reactive particle network, 3D perspective tilt cards, interactive portrait lightbox, gliding header & footer navigation indicators, and `prefers-reduced-motion` support.
- **Real CV Preview & Direct Download**: Connects directly to the original PDF at `public/assets/aistudio/CV_Aditya_Bimandaru_2309f93b.pdf` for inline PDF preview, readable summary fallback, and 1-click download (`CV_Aditya_Bimandaru.pdf`).
- **Strictly Factual Representation**: All education, work history, internships, academy programs, and national/international events match the source CV without fabricated proficiency scores, invented project statuses, or synthetic metrics.
- **ZNTH Product Showcase**: Includes all 9 ZNTH initiatives (`ZNTH DoctFlex`, `ZNTH MonBook`, `ZNTH Music`, `ZNTH SEO`, `ZNTH Kompres`, `ZNTH HealthPhone`, `ZNTH DataScientiest`, `ZNTH Sign`, `ZNTH BTC`) with configurable repository URLs, demo links, statuses, and technical stacks in `src/data/portfolio.ts`.
- **Live GitHub Integration**: Fetches real public profile data, repositories, and 28-day public event activity for `@adtybma` directly from the GitHub REST API.
- **Zero Mandatory Backend Contact Flow**: Supports optional static form endpoints (e.g., Formspree / Web3Forms), `mailto:` client fallback, and formatted clipboard copy.

---

## Requirements

- **Node.js**: `>= 20.19.0` (Node `22` recommended; configured in `.github/workflows/deploy.yml` and `package.json` `engines`)
- **npm**: Compatible with `package-lock.json` (`npm ci`)

---

## Local Development & Verification

```bash
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser.

To run full validation locally before pushing:

```bash
npm ci
npm run lint
npm run build
npm run preview
```

---

## Updating Content, CV & ZNTH Links

All portfolio data lives in `src/data/portfolio.ts`:

1. **`profile`**: Brand, name, bio summary, location, photo path (`public/assets/aistudio/WhatsApp_Image_2026-12-12_at_16.25.21_f861ba2e.jpeg`), and CV PDF path (`public/assets/aistudio/CV_Aditya_Bimandaru_2309f93b.pdf`).
2. **`contact`**:
   - `email`: `[email removed]` (powers direct `mailto:` links and form fallback).
   - `linkedinUrl`, `instagramUrl`, `githubUsername`.
   - `formEndpoint`: Leave empty to use `mailto:` / clipboard fallback, or set a static form endpoint (such as Formspree or Web3Forms) to enable direct form POST submissions.
3. **`projects`**: Update `status`, `techStack`, `repoUrl`, and `demoUrl` for any of the 9 ZNTH projects as repositories and demos become public.
4. **`certifications`**: Attach verified `credentialUrl` links if desired.

---

## Deploying to `https://adtybma.github.io`

This repository is pre-configured with `.github/workflows/deploy.yml` and `vite.config.ts` (`base: process.env.VITE_BASE_PATH || '/'`).

### Automated Deployment via GitHub Actions (Recommended)

1. Ensure `.aistudio/` is never committed (excluded via `.gitignore`).
2. Push this codebase to the `main` branch of `https://github.com/adtybma/adtybma.github.io` (or a project repository under `adtybma`).
3. In GitHub, open **Repository Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. The workflow runs `npm ci`, `npm run lint`, and `npm run build` on Node 22:
   - When deployed to `adtybma.github.io`, `VITE_BASE_PATH` resolves automatically to `/` for `https://adtybma.github.io`.
   - When deployed to a project repository (`adtybma/<repo-name>`), `VITE_BASE_PATH` resolves automatically to `/<repo-name>/`.

### Manual Production Build

For user site root (`https://adtybma.github.io`):

```bash
npm ci
npm run lint
VITE_BASE_PATH=/ npm run build
```

For a project subpath (`https://adtybma.github.io/<repo-name>/`):

```bash
npm ci
npm run lint
VITE_BASE_PATH=/<repo-name>/ npm run build
```

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages CI/CD (Node 22, npm ci, lint, build)
├── .gitignore                     # Excludes node_modules, dist, env files, and .aistudio/
├── index.html                     # SEO, Open Graph, Twitter cards & JSON-LD
├── package.json                   # Project dependencies and Node >=20.19.0 engine spec
├── package-lock.json              # Locked npm dependency tree for reproducible npm ci builds
├── public/
│   ├── .nojekyll                  # Ensures GitHub Pages serves static assets directly
│   └── assets/aistudio/           # Profile photo & original CV PDF
├── src/
│   ├── components/                # Modular UI sections & interactive motion components
│   ├── data/portfolio.ts          # Single source of truth for profile, CV, projects & links
│   ├── index.css                  # Tailwind v4 theme & glassmorphism utilities
│   └── App.tsx                    # Main view state & layout assembly
└── vite.config.ts                 # Vite configuration with VITE_BASE_PATH support
```
