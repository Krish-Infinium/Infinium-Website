# Infinium Solution - Next.js website

Migration of the existing 48-page Infinium Solution HTML website to a Next.js application, with the original content and URLs preserved. This is the internship project **Infinium Solution Website Revamp**.

**Status:** all 48 original pages are migrated (see `MIGRATION-PROGRESS.md`). Content that does not exist in the original website (GeM Services, Amazon & Flipkart AMS, Infinium Jewels) is intentionally not built until approved content is supplied.

## Technology stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js (App Router, Turbopack) | 16.5.0 | Framework |
| React / React DOM | 19.3.1 | UI |
| TypeScript | ^5 | Typed code |
| Tailwind CSS (+ `@tailwindcss/turbopack`) | 4.3.3 | Styling |
| ESLint (`eslint-config-next`) | ^10 / 16.5.0 | Code quality |
| npm | - | Dependencies (`package-lock.json` is committed) |

No other runtime dependencies. No database, no backend, no environment variables are required today.

## Setup

Requires Node.js and npm.

```bash
cd infinium-next
npm ci          # exact install from package-lock.json (or: npm install)
npm run dev     # development server at http://localhost:3000
```

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run lint` | ESLint |
| `npx tsc --noEmit --incremental false` | Type check |
| `npm run build` | Production build |
| `npm run start` | Serve the production build (run `npm run build` first) |

Run `npm run lint`, `npx tsc --noEmit --incremental false` and `npm run build` after every change.

**Fonts:** `app/layout.tsx` loads Geist and Geist Mono with `next/font/google`, so `npm run build` needs internet access to fonts.googleapis.com. If the build machine is offline, switch to `next/font/local` (self-hosted font files).

## Project structure

```
infinium-next/
  app/
    layout.tsx, globals.css, not-found.tsx, page.tsx   root layout, global styles, home page
    <route>/page.tsx                                   one folder per page; original URLs kept (e.g. /web-development)
    case-studies/[slug]/                               the 6 case-study detail pages
    components/
      Header.tsx, Footer.tsx, NavItem.tsx              shared header (desktop menus + mobile drawer) and footer
      site-nav.ts                                      ALL navigation data + implementedPaths (see below)
      ui/            shared UI (Section, PageHero, Breadcrumb, ButtonLink, FaqList, ContactCard, ...)
      services/      service page layout and content blocks
      work/          projects and case-study components
      home/          home page pieces
      contact/       EnquiryForm (Contact page; disabled)
      packages/      SEO / SMO / Website Development package pages (layouts, sliders, accordions, scoped CSS)
    data/
      services/      content of the 37 service pages (copied from the original HTML)
      packages/      content of the 3 package pages
      home.ts, work.ts, products.ts, clients.ts, contact.ts
  public/            images (clients, hero), media (banner video), icons
  scripts/           Python converters that regenerate data files / CSS from the original HTML (optional)
  *.md               documentation (see below)
```

### Navigation and "coming soon" links

`app/components/site-nav.ts` lists every navigation link. A link whose path is not in `implementedPaths` is rendered as "Soon" instead of a dead link. When you add a page, add its path to `implementedPaths`.

`/clients` and the three package pages are linked from the footer (all pages); they are not in the header menus.

## Forms and external services

No form in this project sends data to a server.

- **Contact page (`/contact`)**: the form layout and fields are shown but **disabled**, with a visible notice. It is waiting for an approved backend. What is needed is listed in `CONTACT-FORM-REQUIREMENTS.md`.
- **Website Development Packages (`/website-development-packages`)**: like the original page, submitting opens the visitor's own email app with a pre-filled draft to `info@infinium-solution.com`. Nothing is sent from the website and no success message is shown. A direct submission needs an approved endpoint; the place for it is `PACKAGE_ENQUIRY_ENDPOINT` in `app/components/packages/WebEnquiryForm.tsx` (currently `null`).
- No analytics, no third-party scripts, no secrets. `.env.example` documents variable names only; never commit real values.

## Documentation

| File | Contents |
|---|---|
| `MIGRATION-PROGRESS.md` | The 48 original pages, their routes, status, approved differences, remaining work |
| `ROUTE-TEST-REPORT.md` | Test results (what was run, what was not) |
| `PROJECT-PROGRESS-REPORT.md` | Consolidated report of work completed, limitations and next steps |
| `MERGE-REPORT.md` | How the Stage 6 and Day 8 workstreams were merged |
| `STAGE-6-CHANGES.md` | Clients and Contact pages: files and deliberate differences |
| `DAY8-SUMMARY.md` | Package pages: files, verification, deliberate differences |
| `CONTACT-FORM-REQUIREMENTS.md` | Approvals and information needed to activate the Contact form |
| `AGENTS.md` | Rules for coding agents working on this project |

The original website (`existing-website`) is the read-only content source and is **not** part of this archive.
