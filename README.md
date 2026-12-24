# Avinash Pachauri — Personal Portfolio

A personal portfolio website built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **Prisma (PostgreSQL)**, and **Recharts**.

## Features

- **Light & dark themes** with a persistent header toggle (respects system preference on first visit and prevents flash on load).
- **Home (`/`) & About (`/about`)** highlighting QA automation, enterprise delivery, education, skills, achievements, and an interactive Recharts journey timeline.
- **Projects (`/projects` & `/projects/[slug]`)** with URL-synced search, multi-tag filtering, and data-driven case study detail pages covering real projects from the CV:
  - Fraud Detection & Automated Cheque Verification (BDO Unibank)
  - Claims Management System & RBAC Security (Southern California Edison)
  - Airbnb Demand Prediction (MSc Business Analytics, UoG)
  - CaseCraft — Gen-AI Legal Tech
  - Customer Behaviour Analysis
  - Olist E-Commerce Ecosystem Analysis (with embedded Tableau Public dashboard)
- **Contact (`/contact` & `POST /api/contact`)** with Zod validation, honeypot spam protection, PostgreSQL storage, and optional Nodemailer SMTP delivery.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables in `.env` (optional for local UI preview — projects fall back to `src/data/projects.ts` when `DATABASE_URL` is not set):
   ```env
   DATABASE_URL="postgresql://..."
   DIRECT_URL="postgresql://..."

   # Optional SMTP email notifications for /api/contact
   SMTP_HOST=""
   SMTP_PORT="587"
   SMTP_USER=""
   SMTP_PASS=""
   NOTIFY_FROM=""
   NOTIFY_TO=""
   ```

3. Apply migrations and seed the real projects into PostgreSQL (use `SEED_RESET=1` once to remove any older dummy projects from your database):
   ```bash
   npx prisma migrate deploy
   SEED_RESET=1 node prisma/seed.js
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Production Notes

- `prisma/seed.js` and `src/data/projects.ts` should stay in sync when adding or editing projects.
- The temporary unauthenticated `GET /api/contact` endpoint was removed for security.
- When updating dependencies, consider aligning `eslint-config-next` with `next` (`16.x`).
