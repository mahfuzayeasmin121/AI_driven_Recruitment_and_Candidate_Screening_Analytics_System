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

## Getting Started

```bash
npm install
```

Create a `.env` file with the environment variables you need:

```env
DATABASE_URL=your_postgres_connection_string
JWT_SECRET=replace_with_a_long_random_secret
GROQ_API_KEY=your_groq_api_key
SMTP_USER=your_smtp_email
SMTP_PASS=your_smtp_app_password
```

`DATABASE_URL` is required for login and database features. `GROQ_API_KEY` enables AI tools, and `SMTP_USER` / `SMTP_PASS` enable interview emails. Keep `.env` private and never commit real credentials.

```bash
npm run drizzle:migrate
npm run dev
```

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
