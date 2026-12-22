# AI-powered Recruiter System

AI-powered recruitment screening platform built with **Next.js**, **React 19**, **Drizzle ORM**, and **LangChain**. It combines a recruiter dashboard, candidate management, application handling, an AI chat assistant with RAG over company policy, and automated interview invitation emails.

> This repository was imported as a set of organized commits into the `AI-powered-recruiter-system` repo.

## Features

- **Authentication & user accounts** — register / login / logout with JWT sessions and protected routes (client + server).
- **Recruiter dashboard** — analytics cards, job listings, candidate grids, job detail view, and settings.
- **Job management** — create and list jobs with a seed script for demo data.
- **Applications & candidates** — apply to a job, upload resumes, store files via EdgeStore, duplicate-application detection.
- **Candidate evaluation** — parse uploaded PDF resumes, evaluate candidates against the job description, and score them.
- **AI chat assistant** — agentic chatbot with RAG over company policy using LangChain + Groq, plus AI-generated job descriptions and interview invitations.
- **Email & scheduling** — send interview invitations and schedule meetings via Nodemailer + SMTP.

## Tech Stack

- **Framework:** Next.js 16, React 19
- **Database:** PostgreSQL (Neon) via Drizzle ORM
- **AI:** LangChain, @langchain/groq, EdgeStore, unpdf
- **Auth:** bcryptjs, jsonwebtoken
- **Email:** nodemailer
- **UI:** Tailwind CSS v4, lucide-react, framer-motion, react-dropzone, react-hook-form

## Getting started

Use Node.js 24 and npm. For a local PostgreSQL demo, run these commands in the project root.

```bash
npm ci
npm run db:local
```

Leave the database running. On first launch the script creates a private `.env` from `.env.example`, fills blank database and JWT settings with generated secrets and initializes PostgreSQL in `.local-db`. Keep the file and data directory together. The server listens on loopback port 55432.

In a second terminal, run the following on a fresh local database. Demo seeding resets the demo accounts and the jobs script adds another batch each time.

```bash
npm run drizzle:migrate
npm run seed:demo-users
npm run seed:jobs
npm run dev
```

On later starts use only `npm run db:local` and `npm run dev` in separate terminals. For Neon instead, skip the local server, copy the template to a new `.env`, set `DATABASE_URL` and a random `JWT_SECRET`, then migrate. Keep demo users off shared databases.

Set both EdgeStore keys for résumé uploads, `GROQ_API_KEY` for AI features and SMTP credentials for interview emails. Restart Next.js after editing the file.

### SSLCommerz sandbox

1. Obtain a [sandbox store](https://developer.sslcommerz.com/doc/v4/). Enter its ID and password in `SSLCOMMERZ_STORE_ID` and `SSLCOMMERZ_STORE_PASSWORD` in `.env`. Only test endpoints are used.
2. Use the exact browser origin as `APP_URL`. For server notifications (IPN), use an isolated test deployment reachable over HTTPS with private test accounts. Localhost cannot receive server notifications. Do not expose the development server with public demo credentials.
3. Restart the app, sign in as a recruiter, open **Dashboard → Settings** and select **Start test payment**. Use sandbox payment details only. This simulates BDT 100 without purchasing anything or granting entitlements.
4. Check recent payments after returning. Only a matching low-risk transaction confirmed by the validation API becomes verified. Pending means no valid confirmation has arrived. Refresh after a delayed IPN. Cancellation and failure are browser-reported outcomes.

Run `node --test tests/payments.test.mjs` for offline checkout and validation tests.

Open [http://localhost:3000](http://localhost:3000).

### Demo accounts

After configuring `DATABASE_URL` and applying migrations, create or reset the demo accounts:

```bash
npm run seed:demo-users
```

| Role | Email | Password |
| --- | --- | --- |
| Recruiter (admin) | `demo.admin@example.com` | `DemoAdmin123!` |
| Candidate | `demo.candidate@example.com` | `DemoCandidate123!` |

Sign in at [http://localhost:3000/login](http://localhost:3000/login). These shared credentials are for local demos only; change them before using a database accessible to others.

To add sample job listings, also run `npm run seed:jobs` after demo users are created.

### Database commands

```bash
npm run drizzle:generate # generate a migration after changing the schema
npm run drizzle:migrate  # apply pending migrations
npm run seed:demo-users  # create or reset local demo accounts
npm run seed:jobs        # insert sample job listings
```

See [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) for an architecture and setup summary.

## License

Private / proprietary — all rights reserved.
