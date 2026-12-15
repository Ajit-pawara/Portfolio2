# Robin — Cybersecurity Portfolio

Personal portfolio website for **Robin (Ajit Ranjit Pawara)** — Cybersecurity Student & Full-Stack Developer from Karad, Maharashtra, India.

Built with a dark editorial "Neo-Human Futurism" aesthetic, smooth motion, and a focus on performance and clarity.

## Live / Repo
- Repo: https://github.com/Ajit-pawara/Portfolio2
- (Deploy link): https://ajit-pawara.github.io/Portfolio2/

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **SCSS Modules**
- **GSAP + ScrollTrigger** (reveal animations)
- **Lenis** (smooth scrolling)
- **Three.js** (interactive visuals)

## Features
- Editorial hero with portrait integration and key metrics
- Interactive capability matrix
- Featured project showcase
- Journey timeline + technical arsenal
- One-click email copy contact section
- `prefers-reduced-motion` support + manual motion toggle
- SEO metadata / OpenGraph / robots
- `public/llms.txt` for AI/LLM crawlers

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Customize
Most content is centralized in:
- `src/data/site.ts` — name, bio, links, projects, skills, journey
- `src/app/layout.tsx` — metadata / domain
- `public/profile.jpg` — portrait image
- `public/llms.txt` — LLM summary
- `public/robots.txt` — sitemap/domain

## Deploy
### GitHub Pages (configured)
This repo includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) for static export deployment.

1. Go to **Repo Settings → Pages**
2. Set **Source** to **GitHub Actions**
3. Push to `main` (or run the workflow manually)

The site will be live at: `https://ajit-pawara.github.io/Portfolio2/`

### Vercel (alternative)
1. Import this GitHub repo in Vercel
2. Framework preset: Next.js
3. Deploy

## Author
**Robin (Ajit Ranjit Pawara)**
- GitHub: https://github.com/Ajit-pawara
- LinkedIn: https://www.linkedin.com/in/ajit-pawara-69541a305/
- Instagram: https://www.instagram.com/robin_igl
- Email: ajitdawar1729@gmail.com

---
Built with Next.js, GSAP & Three.js.
