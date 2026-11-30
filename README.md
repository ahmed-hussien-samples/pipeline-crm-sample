# PipeLine CRM: CRM and lead tracker

Leads with a pipeline board (New, Contacted, Qualified, Proposal, Won, Lost), follow-up tasks, quotes with line items and VAT (printable / save as PDF), WhatsApp follow-up buttons, dashboard and reports. React + Vite + TypeScript + Tailwind + shadcn-style components; Node/Express backend; SQLite (or Postgres via `DATABASE_URL`). Roles: admin, sales manager, sales rep, viewer. English and Arabic (RTL), light and dark, mobile first.

**WhatsApp follow-up:** the WhatsApp icon on a lead opens WhatsApp (wa.me) with a message prefilled from `whatsappTemplate` in the config. Nothing is sent automatically; the user presses send in WhatsApp.

**Known gaps:** the Postgres adapter is written but was not run against a live Postgres in this build (SQLite is what the tests and screenshots used). Quotes are not emailed or sent, print/PDF uses the browser print dialog. No file attachments, no email integration, no audit log.

## Run it locally
```
npm install
npm run build
npm start            # http://localhost:8787  (API + app together)
# dev mode: npm run dev
npm test             # API, roles and computed-field tests
```
First start creates `data.db` (SQLite, no setup) and loads sample data. Demo logins are shown on the sign-in page (password `demo1234`).

## Re-skin for a client (one file: `app.config.ts`)
| Switch | Where | What it does |
|---|---|---|
| Name, tagline, currency | `brand` | Product name (EN/AR), tagline, currency code |
| Logo | `brand.logo`, `brand.logoDark` + files in `public/` | Replace `public/logo.svg`, `public/logo-dark.svg`, `public/favicon.svg` |
| Colours | `theme: makeTheme({ primary, primaryDark })` | Solid colours for light and dark. Neutrals live in `shared/theme.ts` |
| Language | `languages.enabled` / `default` | `['en']`, `['ar']` or both. Arabic switches the whole UI to RTL |
| Modules | `modules` | Set a module to `false` to hide it and block its API |
| Roles | `roles` + each entity's `roles` in `schema.ts` | Who can read, write, delete |
| Sample banner | `sampleBanner` | Honest "sample data" banner. Shown only while the database holds sample data |
| Dashboard and reports | `dashboard`, `reports` | Cards, charts, report tables (CSV export) |
| Fields and screens | `schema.ts` | Add or rename fields, statuses and their colours |

## Real data (no sample data)
Start with `SAMPLE_DATA=off ADMIN_EMAIL=you@client.com ADMIN_PASSWORD=<long password> AUTH_SECRET=<random string> npm start`. This skips the sample records and creates one admin.

## Free hosting
- **Render / Railway / Fly free tiers (one Node service):** build command `npm install && npm run build`, start command `npm start`. Set `AUTH_SECRET`.
- **Database:** SQLite file works on a host with a persistent disk. On free tiers with an ephemeral disk, set `DATABASE_URL` to a free Postgres (Neon or Supabase) and run `npm install pg`; the code switches automatically (see `server/db.ts`).
- Nothing in this package is published anywhere. This is source only.
