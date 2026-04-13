<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Agent Instructions — SNAP Website Project

## Project Overview
This repository is the web presence for **"SNAP – Servis telefonů a PC,"** a local phone and computer repair service in Nový Bor, Czech Republic. The site is designed for high conversion via local SEO, transparent pricing, trust signals, and frictionless contact flows.

The core business strategy, copywriting, wireframes, and segment definitions live in [`snap_website_strategy.md`](./snap_website_strategy.md). **All development must adhere to the goals and styling rules defined there.**

## Tech Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript)
- **Styling:** Tailwind CSS v4 (`@theme inline` in `globals.css`, no `tailwind.config.ts`)
- **Icons:** Lucide React
- **Fonts:** Inter (body) + Plus Jakarta Sans (headings) via `next/font/google`
- **Forms:** [Formspree](https://formspree.io/) via `@formspree/react` (form ID: `mjgpwdvz`)
- **Hosting:** Vercel or Netlify

## Build and Test Commands
```bash
npm install        # Install dependencies
npm run dev        # Start dev server (Turbopack)
npm run build      # Production build
npm start          # Start production server
npm run lint       # ESLint check
```

## Project Architecture

```
src/
├── app/                            # Next.js App Router pages
│   ├── layout.tsx                  # Root layout (lang="cs", fonts, Header, Footer)
│   ├── page.tsx                    # Homepage
│   ├── cenik/page.tsx              # Pricing
│   ├── kontakt/page.tsx            # Contact (uses ContactForm client component)
│   ├── o-nas/page.tsx              # About
│   ├── faq/page.tsx                # FAQ
│   └── sluzby/                     # Services
│       ├── page.tsx                # Services index
│       ├── oprava-telefonu/
│       ├── oprava-notebooku-pc/
│       ├── zachrana-dat/
│       ├── softwarove-problemy/
│       └── diagnostika/
├── components/
│   ├── layout/
│   │   ├── Header.tsx              # Sticky nav with click-to-call CTA
│   │   └── Footer.tsx              # Footer with sitemap links, contact, hours
│   ├── forms/
│   │   └── ContactForm.tsx         # "use client" — Formspree integration
│   └── templates/
│       └── ServicePageTemplate.tsx  # Reusable template for all /sluzby/* pages
```

## Key Patterns & Conventions

### Service Pages
All `/sluzby/*` routes use `ServicePageTemplate.tsx` — a Server Component that accepts props (`heroTitle`, `features`, `pricingTable`, `faqs`). **Do not create one-off layouts for individual services.** Add new services by creating a new route folder and passing content props to the template.

### Server vs. Client Components
Everything is a **Server Component by default**. Only `ContactForm.tsx` uses `"use client"` for React state (Formspree submission). Avoid adding `"use client"` unless interactive state is strictly required.

### Tailwind v4
This project uses Tailwind CSS v4 with the new `@theme inline` directive in `src/app/globals.css`. There is **no `tailwind.config.ts`** file. Custom colors are defined as CSS variables:
- `--color-primary` → `#F97316` (orange, CTA)
- `--color-foreground` → `#1A1A2E` (dark blue, text)
- `--color-background` → `#F8FAFC` (light gray, bg)
- `--color-success` → `#22C55E` (green, trust)
- `--color-info` → `#3B82F6` (blue, secondary)

### Font Variables
Fonts are loaded in `layout.tsx` and exposed as CSS variables `--font-inter` and `--font-jakarta`, mapped to `--font-sans` and `--font-heading` in the theme.

## Code Style Guidelines
- **Language:** All user-facing text, copy, and SEO metadata **must be in Czech**. Code, variables, comments, and commit messages should be in **English**.
- **Components:** Modular, reusable. Separate UI from state logic.
- **Styling:** Tailwind utility classes only. Mobile-first approach.
- **Aesthetics:** Light theme. Clean whitespace. Trust-first design — sticky header with phone number, transparent pricing, review blocks.

## Testing Instructions
- **Responsive:** Verify across desktop and mobile breakpoints. Touch targets ≥ 44×44 px.
- **Core Web Vitals:** Target LCP < 2.5s, CLS < 0.1, FID < 100ms.
- **Forms:** Test the `/kontakt` form submission flow — verify submitting state, success state, and error handling.
- **Navigation:** All Header and Footer links must resolve to valid routes.

## Security Considerations
- **Secrets:** Store API keys and credentials in `.env.local` (git-ignored). The Formspree form ID is currently hardcoded in `ContactForm.tsx` — acceptable for public form endpoints.
- **Data Privacy:** Collect only name, phone, device type, and problem description. No email required. Privacy-first approach aligned with the business trust model.
- **Dependencies:** Run `npm audit` periodically to check for vulnerabilities.
