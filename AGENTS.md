<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project guidance

- Read the relevant guide in `node_modules/next/dist/docs/` before changing Next.js routes, pages, layouts, or configuration. Follow the installed Next.js version, not remembered conventions.
- Keep database schema changes and their generated Drizzle migrations together. Apply migrations before relying on changed database fields.
- Keep credentials and local environment values in `.env`; never include them in commits or logs.
- Use bcrypt hashes for account passwords. Demo credentials are for local development only.
- Read `PROJECT_CONTEXT.md` for the application layout and setup workflow.
