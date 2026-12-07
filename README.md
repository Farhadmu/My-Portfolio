# Md. Farhadul Islam — Portfolio

![Portfolio preview](./public/screenshot.png)

Personal portfolio website of **Md. Farhadul Islam**, a Computer Science & Engineering undergraduate at BAIUST building modern, performant and accessible web products. The site features an interactive 3D hero scene, live project showcases, and a fully data-driven content layer.

**🔗 Live:** _add your deployed URL here_
**📄 Resume:** [`/Farhad_Resume.pdf`](./public/Farhad_Resume.pdf)

---

## ✨ Features

- **Interactive 3D Hero** — a Three.js / React Three Fiber scene (orbiting rings, particle field, floating tech-stack tags) that eases its zoom and tilt as you scroll, with mouse parallax. Falls back to a lightweight CSS orb on mobile and reduced-motion.
- **Live Activity Feed** — a "currently building" roadmap plus latest blog posts.
- **Credibility section** — testimonials, certificates/achievements, and a Problem → Approach → Result case-study spotlight for the featured project.
- **Project search & filter** — search by name or tech, or filter by stack chips.
- **Contact form with real delivery** — [Formspree](https://formspree.io)-backed submission with a honeypot spam-guard, falling back to a `mailto:` draft if no form ID is configured.
- **Command palette (⌘K / Ctrl+K)** — quick navigation to any section or external link.
- **Floating WhatsApp button** for instant contact.
- **Visitor analytics** — [Vercel Analytics](https://vercel.com/analytics) with custom events for resume clicks, project link clicks, and contact-form outcomes.
- **SEO-ready** — Open Graph image, Twitter cards, canonical URL, and full favicon set.
- Fully responsive, dark-themed, accessible design system built on Tailwind CSS.

---

## 🛠 Tech Stack

| Layer          | Technology                                                                    |
| -------------- | ----------------------------------------------------------------------------- |
| Framework      | [TanStack Start](https://tanstack.com/start) (React, SSR, file-based routing) |
| Language       | TypeScript                                                                    |
| Styling        | Tailwind CSS + shadcn/ui components                                           |
| 3D / Animation | React Three Fiber, @react-three/drei, Motion (Framer Motion)                  |
| Data fetching  | TanStack Query                                                                |
| Forms          | Formspree                                                                     |
| Analytics      | Vercel Analytics                                                              |
| Icons          | lucide-react                                                                  |
| Build tool     | Vite + Nitro                                                                  |

All page content — profile info, skills, projects, education, experience, testimonials, certificates — lives in a single typed data file: [`src/data/portfolio.ts`](./src/data/portfolio.ts). Update that file to update the site; no component code needs to change for content edits.

---

## 📁 Project Highlights

- **FixItNow** — Home service marketplace (Next.js 14, Stripe, role-based dashboards)
- **ArtHub**, **DriveFleet**, **KeenKeeper**, **SunCart**, **DigiTools** — full-stack MERN/Next.js applications
- **GitHub Issues Tracker**, **Job Application Tracker** — utility tools
- 🏆 6th place, **SUST CSE Carnival 2026** hackathon (700+ registered teams)
- Front-End AI Engineering Internship — FlyRank AI

Full details, live links and source repos for each project are on the Projects section of the live site.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install & run locally

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

### Build for production

```bash
npm run build
```

---

## ⚙️ Configuration

A few values in [`src/data/portfolio.ts`](./src/data/portfolio.ts) need to be filled in before the site is fully live:

| Field                 | Purpose                                                                                                                                                                 |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `profile.formspreeId` | Contact form delivery — sign up free at [formspree.io](https://formspree.io) and paste your form ID. Until set, the form falls back to opening the visitor's email app. |
| `profile.siteUrl`     | Your deployed URL — used for canonical link, Open Graph and Twitter card meta tags.                                                                                     |

---

## 📦 Deployment

This project is built with **TanStack Start** on **Nitro**, which auto-detects the deploy target from the build environment:

- **Vercel** (recommended) — connect the repo at [vercel.com](https://vercel.com) → Import Project. No custom build settings needed; `npm run build` and Nitro's Vercel preset handle the rest.
- **Netlify** — supported via `netlify.toml` (already configured). Deploy through a connected Git repo, not manual folder upload — this app is server-rendered and needs Netlify's build step to generate its serverless function.

---

## 📄 License

Personal portfolio — all rights reserved. Feel free to reference the structure, but please don't republish the content or assets as your own.
