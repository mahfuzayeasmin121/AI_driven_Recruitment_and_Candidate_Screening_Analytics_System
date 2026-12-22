import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Brain,
  FileSearch,
  BadgeCheck,
} from "lucide-react";

import { desc, eq } from "drizzle-orm";
import { jobs } from "@/lib/schema";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export default async function HomePage() {
  const user = await getCurrentUser();
  const openings = await db.select({
    id: jobs.id, title: jobs.title, company: jobs.companyName,
  }).from(jobs).where(eq(jobs.status, "PUBLISHED"))
    .orderBy(desc(jobs.publishedAt), desc(jobs.id)).limit(3);
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-white via-teal-50 to-sky-100">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.2fr_1fr] lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600">
              <Sparkles className="h-4 w-4" />
              AI-assisted recruitment
            </div>

            <h1 className="mt-8 text-5xl font-bold leading-tight tracking-tight text-slate-950 md:text-6xl">
              Find your next role.<br /><span className="text-teal-700">Build your team.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Explore open positions and track your applications. Hiring teams can post jobs, review résumés and plan interviews in one place.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/jobs"
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-800"
              >
                Browse Jobs
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href={user ? (user.role === "ADMIN" ? "/dashboard" : "/user/applications") : "/login"}
                className="rounded-2xl border border-slate-200 px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-100"
              >
                {user ? (user.role === "ADMIN" ? "Recruiter dashboard" : "My applications") : "Sign in"}
              </Link>
            </div>
          </div>
          <aside className="min-w-0 rounded-3xl border border-white bg-white/90 p-6 shadow-xl shadow-teal-900/10 sm:p-8">
            <h2 className="mb-3 text-xl font-semibold tracking-tight">Latest openings</h2>
            {openings.length === 0 && <p className="text-slate-600">No jobs are open right now.</p>}
            {openings.map(({ id, title, company }) => (
              <Link key={id} href={`/job/details/${id}`} className="group flex items-center gap-4 border-t border-slate-100 py-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-teal-100 font-bold text-teal-900">{company.slice(0, 1)}</span>
                <div className="min-w-0 flex-1 break-words">
                  <p className="font-semibold group-hover:text-teal-700">{title}</p>
                  <p className="text-sm text-slate-500">{company}</p>
                </div>
                <ArrowRight size={18} className="shrink-0 text-teal-700" />
              </Link>
            ))}
          </aside>
        </div>
      </section>

      {/* Features */}

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-20 md:grid-cols-3 lg:px-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <Brain className="h-8 w-8 text-teal-700" />

            <h3 className="mt-6 text-xl font-semibold">AI Resume Analysis</h3>

            <p className="mt-3 leading-7 text-slate-600">
              Automatically evaluate resumes and identify the strongest
              candidates using structured AI assessment.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <FileSearch className="h-8 w-8 text-teal-700" />

            <h3 className="mt-6 text-xl font-semibold">
              Smart Candidate Review
            </h3>

            <p className="mt-3 leading-7 text-slate-600">
              Review extracted candidate information, AI summaries, rubric
              scores, and resume insights in one place.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <BadgeCheck className="h-8 w-8 text-teal-700" />

            <h3 className="mt-6 text-xl font-semibold">Faster Hiring</h3>

            <p className="mt-3 leading-7 text-slate-600">
              Reduce manual screening and focus on interviewing the candidates
              that best match your requirements.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="rounded-[32px] bg-slate-900 px-10 py-16 text-center text-white">
          <h2 className="text-4xl font-bold">
            Ready to explore opportunities?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-slate-300">
            Browse open positions, upload your resume, and let AI help match
            your skills with the right job.
          </p>

          <Link
            href="/jobs"
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            Explore Jobs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
