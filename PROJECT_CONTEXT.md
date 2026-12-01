# Project Context

## Purpose

HireFlow is a recruitment screening application for recruiters and candidates. Recruiters manage job listings and review applications; candidates browse jobs and submit resumes. The app also includes AI-assisted resume evaluation, a policy-aware chat assistant, generated job content, and interview email tools.

## Stack and structure

- Next.js 16 App Router and React 19, with pages and route handlers under `src/app/`.
- Shared UI components under `src/components/`.
- PostgreSQL accessed through Neon and Drizzle. The schema is in `src/lib/schema.js`; migrations are under `drizzle/migrations/`.
- Authentication uses bcrypt password hashes and JWT cookies in `src/lib/auth.js`.
- AI tools and prompts are under `src/lib/ai/`; company policy context lives in `rag/company-policy.md`.
- Database scripts are under `scripts/`.

## Local setup

1. Install dependencies with `npm install`.
2. Configure `.env` with `DATABASE_URL`. Set `JWT_SECRET` for a stable local session key. Add `GROQ_API_KEY` for AI and `SMTP_USER` / `SMTP_PASS` for email features.
3. Apply database migrations with `npm run drizzle:migrate`.
4. Create demo accounts with `npm run seed:demo-users`.
5. Start the web app with `npm run dev` and visit `http://localhost:3000`.

The README lists the local-only demo account credentials. `npm run seed:jobs` creates sample job listings linked to the demo recruiter account, so run `npm run seed:demo-users` first.

## Data and credential handling

- Never commit `.env`, API keys, database URLs, or personal credentials.
- Demo passwords in the README are public, local-only examples. Do not use them on a shared or production database.
- Store account passwords as bcrypt hashes; do not add plaintext passwords to SQL or application data.
- Demo-user seeding is idempotent by email and resets the demo accounts' role and password to the documented values.
