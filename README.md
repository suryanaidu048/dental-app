# Lohitha Dental

[![Angular](https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white)](https://angular.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![SCSS](https://img.shields.io/badge/SCSS-CF649A?logo=sass&logoColor=white)](https://sass-lang.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A clean, single-doctor dental clinic website for **Dr Lohitha Balla** — built with Angular 22, TypeScript and SCSS.

> Dentistry that puts you *at ease.* Same-week appointments, every price agreed before we start, and a dentist who explains what she sees.

## Features

- **Hero** with the clinic's own photo, announce pill, trust row and booking call-to-action
- **Treatments explorer** — click a treatment to see its description, duration and price (₹)
- **Transparent pricing** — three plans, agreed before treatment starts
- **Meet your dentist** — single-doctor clinic: Dr Lohitha Balla, Principal Dentist
- **Inside the clinic** gallery (placeholder images until real clinic photos are added)
- **Nervous patients** — a calm, three-step approach for anxious patients
- **Patient stories** and a **stats strip**
- **Booking form** — request a visit; confirmation is currently shown locally (see [Roadmap](#roadmap))
- **404 page**, scroll-reveal animations, marquee ticker and an animated loading screen (Lottie)
- **Server-side rendering (SSR)** with browser-only guards for browser APIs

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Angular 22 (standalone components, SSR) |
| Language | TypeScript 6 |
| Styling | SCSS, Newsreader (Google Fonts) |
| Animation | lottie-web, CSS transitions |
| Testing | Vitest (`ng test`) |
| Backend / DB | Supabase — **planned, not yet wired up** |
| Hosting | Netlify (planned) |

Design tokens: Ice `#B8D5E6` (60%), Navy `#0F1E3C` (30%), Coral `#E8544A` (10%).

## Project structure

```text
dental-app/
├── public/
│   ├── image.png                  # Hero photo (the clinic's own image)
│   ├── placeholder.svg            # Branded "Photo coming soon" placeholder
│   ├── favicon.ico
│   └── animations/
│       └── dentist-checking-teeth.json   # Lottie loading animation
├── src/
│   ├── index.html
│   ├── main.ts                    # Browser bootstrap
│   ├── server.ts                  # SSR server entry
│   ├── styles.scss                # Design tokens + global styles
│   └── app/
│       ├── app.ts / app.html      # Root component + loading overlay
│       ├── app.routes.ts          # '' -> Home, '**' -> 404
│       ├── app.routes.server.ts
│       ├── app.config.ts
│       ├── components/            # booking, dentists, footer, header, hero,
│       │                          # home, loading, nervous, not-found, practice,
│       │                          # pricing, stats, testimonials, treatments
│       ├── data/
│       │   └── dental.data.ts     # Treatments, pricing plans, dentist, testimonials
│       └── directives/
│           └── reveal.directive.ts  # Scroll-reveal (SSR-safe)
└── .github/workflows/ci.yml
```

## Getting started

### Prerequisites

- Node.js **22** (see `package.json` — `packageManager: npm@10.9.9`)
- npm 10

### Run locally

```bash
npm install
npm start          # or: ng serve
```

Open [http://localhost:4200](http://localhost:4200). The app reloads automatically when you change a file.

### Available scripts

| Command | What it does |
| --- | --- |
| `npm start` | Start the dev server (`ng serve`) |
| `npm run build` | Production build (SSR) into `dist/dental-app/` |
| `npm test` | Run unit tests with Vitest |
| `npm run watch` | Development build in watch mode |
| `npm run serve:ssr:dental-app` | Serve the SSR production build |

## Environment

Copy the example file and fill in your own values. **Never commit real keys.**

```bash
cp .env.example .env
```

| Variable | Used for |
| --- | --- |
| `SUPABASE_URL` | Supabase project URL (planned) |
| `SUPABASE_ANON_KEY` | Supabase anon key (planned, public-safe) |

> Supabase is **deferred** — the booking form currently stores nothing and shows a local confirmation. When it is wired up, bookings will be saved to Supabase with Row Level Security (public insert-only). The `service_role` key must never be put in the frontend.

## Deployment

The production build is:

```bash
npm run build
```

For static hosting on Netlify, publish `dist/dental-app/browser`.

> Note: the project currently has SSR enabled (`outputMode: server` in `angular.json`). For a plain static Netlify deploy, either disable SSR or deploy the SSR build on a Node host / adapter.

## Images

Only one real photo is in the repo: the hero image (`public/image.png`). Every other photo slot uses the branded placeholder `public/placeholder.svg` ("Photo coming soon"). To use a real photo, replace the `src` in the relevant component (or the `photo` field in `src/app/data/dental.data.ts` for the dentist) — do not add stock photos of people who are not the clinic's patients or staff.

## Roadmap

- [ ] Supabase: save bookings, load treatments from the database
- [ ] Admin view of bookings (login-protected)
- [ ] Real clinic and dentist photos (replacing placeholders)
- [ ] Netlify deployment
- [ ] SEO meta tags and sitemap

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT — see [LICENSE](LICENSE). © 2026 Surya Teja Gajula.
