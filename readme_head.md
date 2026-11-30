# PipeLine CRM: CRM and lead tracker

Leads with a pipeline board (New, Contacted, Qualified, Proposal, Won, Lost), follow-up tasks, quotes with line items and VAT (printable / save as PDF), WhatsApp follow-up buttons, dashboard and reports. React + Vite + TypeScript + Tailwind + shadcn-style components; Node/Express backend; SQLite (or Postgres via `DATABASE_URL`). Roles: admin, sales manager, sales rep, viewer. English and Arabic (RTL), light and dark, mobile first.

**WhatsApp follow-up:** the WhatsApp icon on a lead opens WhatsApp (wa.me) with a message prefilled from `whatsappTemplate` in the config. Nothing is sent automatically; the user presses send in WhatsApp.

**Known gaps:** the Postgres adapter is written but was not run against a live Postgres in this build (SQLite is what the tests and screenshots used). Quotes are not emailed or sent, print/PDF uses the browser print dialog. No file attachments, no email integration, no audit log.

