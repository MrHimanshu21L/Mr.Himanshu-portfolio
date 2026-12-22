<div align="center">
  <img width="100%" src="./assets/hero-swarm.svg" alt="Himanshu Kumar Gupta — Animated 3D Multi-Agent Swarm Reactor Banner" />
</div>

<br />

# Himanshu Kumar Gupta — AI & ML Portfolio

<p align="left">
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

A modern, responsive personal portfolio built for **Himanshu Kumar Gupta** — Computer Science & Engineering (AI & ML) undergraduate at **B. P. Mandal College of Engineering (BEU, Patna)**. Designed for fast loading across phones, tablets, laptops, and desktops, with Day/Night themes, interactive project galleries, verified internship credentials, and direct email contact.

---

## Tech Stack & Languages

<div align="center">
  <img width="100%" src="./assets/skills-swarm.svg" alt="3D Holographic Glass Vault — Tech Stack & Languages" />
</div>

---

## Portfolio Sections

| Section | Highlights |
| --- | --- |
| **Hero** | Responsive inline mobile avatar + desktop circular ring, quick metrics (`12+ Projects`, `8.13 CGPA`), and built-in **Resume Preview & PDF Download** modal |
| **About & Skills** | First-principles bio, academic metrics, and interactive **Skill Category Filter Tabs** (`All`, `AI / ML`, `Languages`, `Web`, `Tools`) |
| **Research** | Core focus across Machine Learning, Data Analysis, Deep Learning, and AI Interfaces |
| **Internships** | 3 verified industrial internships (**EzyIntern**, **Edulogy Institute**, **Aagaaz Training Centre**) with completion certificates & offer letters |
| **Projects** | 3-column card grid featuring **ResearchAI**, **AI Handwritten Character Recognition**, and **Modern Personal Portfolio** with inline 16:9 slide switching and touch swipe |
| **Certifications** | Featured & full view of 9 credentials from **IIT Bombay (Spoken Tutorial)** and **Cisco Networking Academy / OpenEDG** with compact preview modals |
| **GitHub Analytics** | Server-fetched live GitHub profile & language stats (`lib/github.ts`) with 5s timeout and graceful fallback cards |
| **Education & Experience** | Expandable timeline covering B.Tech CSE (AI & ML), Class XII (PCM), Class X, and internship/project milestones |
| **Contact** | Direct **Web3Forms** email notifications, `mailto:` fallback, honeypot bot protection, and 1-tap Email copy |

---

## Key Features & Engineering Highlights

- **Phone, Tablet & Laptop Optimization:** Adaptive grids, 44px+ touch targets, iOS-safe input sizing, and smooth mobile drawer navigation with scroll progress indicator.
- **Performance & Image Optimization:** Uses `next/image` (WebP/AVIF compression with configured `qualities: [75, 85, 95]`), self-hosted `next/font/google` (`Manrope` & `Sora`), and a battery-friendly `SpaceBackground` canvas (30fps mobile cap, offscreen nebula cache, visibility pause, and `prefers-reduced-motion` support).
- **Day & Night Mode:** Powered by `next-themes` (`class` attribute) with full CSS variable theming and theme-aware canvas background.
- **Security Hardening:** Includes HTTP security headers in `next.config.ts` (`X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, `poweredByHeader: false`) and `.gitignore` protection for `.env*.local`.
- **SEO & PWA Ready:** Includes vector SVG favicon (`app/icon.svg`), dynamic Apple touch icon (`app/apple-icon.tsx`), OpenGraph/Twitter cards, `manifest.ts`, `robots.ts`, and `sitemap.ts`.

---

## Project Structure

```text
portfolio-next/
├── app/
│   ├── apple-icon.tsx          # Dynamic 180x180 Apple touch icon
│   ├── globals.css             # Theme tokens (dark/light), glass cards, modal styles
│   ├── icon.svg                # Branded HG browser tab favicon
│   ├── layout.tsx              # Fonts (Manrope, Sora), ThemeProvider, SEO metadata
│   ├── manifest.ts             # Web app manifest
│   ├── page.tsx                # Main page assembling all sections + GitHub SSR fetch
│   ├── robots.ts               # Search crawler rules
│   └── sitemap.ts              # Dynamic XML sitemap
├── components/
│   ├── layout/
│   │   ├── footer.tsx          # Footer with social links
│   │   └── navbar.tsx          # Responsive navbar, mobile drawer, Night/Day toggle, scroll bar
│   ├── sections/
│   │   ├── about.tsx           # Bio, metrics, and filterable technical skills
│   │   ├── certificates.tsx    # Certifications grid & compact modal preview
│   │   ├── contact.tsx         # Web3Forms contact form and copy email button
│   │   ├── experience.tsx      # Education & work history accordion
│   │   ├── github-stats.tsx    # Live GitHub stats & language breakdown
│   │   ├── hero.tsx            # Hero banner, stats, and Resume preview modal
│   │   ├── internships.tsx     # Verified internships with certificates & offer letters
│   │   ├── projects.tsx        # 3-col project cards with inline swipeable image galleries
│   │   └── research.tsx        # Research areas & current focus
│   └── ui/
│       ├── space-background.tsx # Theme-aware animated starfield & nebula canvas
│       └── theme-provider.tsx   # next-themes wrapper
├── data/
│   └── portfolio.ts            # Central typed portfolio data (projects, internships, skills, etc.)
├── lib/
│   ├── github.ts               # GitHub REST API client with timeout & fallbacks
│   └── utils.ts                # Tailwind class merge helper
├── public/
│   ├── certificates/           # Course & internship PDFs + preview thumbnails
│   ├── images/                 # Profile image
│   ├── projects/               # Project screenshots (ResearchAI, AlphaDigitAI, Portfolio)
│   └── resume.pdf              # Latest downloadable resume
├── .env.example                # Environment variable template
├── .gitignore                  # Excludes .env*.local, node_modules, .next, and keys
├── next.config.ts              # Image qualities, remote patterns, and security headers
└── package.json                # Dependencies & npm scripts
```

---

## Local Development

### Prerequisites
- **Node.js 18+** and **npm**

### Setup Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/MrHimanshu21L/Mr.Himanshu-portfolio.git
   cd Mr.Himanshu-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create `.env.local` in the project root (copied from `.env.example`):
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
   ```
   *(If omitted, the contact form automatically falls back to opening a pre-filled `mailto:` draft.)*

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

5. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```

---

## Deployment (Vercel)

1. Push the project to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com) and import the repository.
3. Under **Project Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` = your Web3Forms key
4. Deploy — Vercel builds and serves the app with automatic HTTPS and Next.js image optimization.
5. In your [Web3Forms](https://web3forms.com) dashboard settings, add your live `.vercel.app` (or custom) domain to allowed domains.

---

## Connect

- **GitHub:** [github.com/MrHimanshu21L](https://github.com/MrHimanshu21L)
- **LinkedIn:** [linkedin.com/in/mrhimanshu21l](https://linkedin.com/in/mrhimanshu21l)
- **Email:** himanshukumargptbth85@gmail.com
