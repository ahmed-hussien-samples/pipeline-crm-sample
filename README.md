# PipeLine CRM: CRM and lead tracker (sample project)

A sample business app for a fictional company, by Ahmed Hussien (Cairo). All data is fictional demo data. No real company or client is involved.

Leads with a pipeline board (New, Contacted, Qualified, Proposal, Won, Lost), follow-up tasks, quotes with line items and VAT (printable / save as PDF), WhatsApp follow-up buttons, dashboard and reports. React + Vite + TypeScript + Tailwind + shadcn-style components; Node/Express backend; SQLite (or Postgres via `DATABASE_URL`). Roles: admin, sales manager, sales rep, viewer. English and Arabic (RTL), light and dark, mobile first.
**WhatsApp follow-up:** the WhatsApp icon on a lead opens WhatsApp (wa.me) with a message prefilled from `whatsappTemplate` in the config. Nothing is sent automatically; the user presses send in WhatsApp.

- `web/`: React 18 + Vite + TypeScript + Tailwind, English and Arabic (RTL), light and dark. Deployed on GitHub Pages.
- `api/`: Hono on Cloudflare Workers with Neon Postgres. A generic schema-driven API: tables, validation, roles, computed fields and hooks come from `web/schema.ts` and `web/app.config.ts`.

Each browser gets its own private demo workspace, seeded on first visit. "Reset sample data" (admin) re-seeds it. Demo logins are shown on the sign-in page (password `demo1234`).

Live: https://ahmed-hussien-samples.github.io/pipeline-crm-sample/

Run: `cd web && npm i && VITE_API_URL=<api url> npm run dev`. API secrets: DATABASE_URL, ADMIN_KEY, SESSION_SECRET. Demo-only password hashing, not for real accounts.
