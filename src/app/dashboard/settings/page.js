import { desc, eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { ArrowUpRight, CreditCard } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { sandboxPayments as payments } from "@/lib/schema";
import { amountBdt, settings } from "@/lib/sslcommerz";

const labels = {
  pending: "Awaiting verification",
  unavailable: "Checkout unavailable",
  failed: "Failed",
  cancelled: "Cancelled",
  verified: "Verified",
};

export default async function SettingsPage() {
  const user = await getCurrentUser();
  if (user?.role !== "ADMIN") redirect("/login");
  const ready = Boolean(settings());
  const history = await db.select().from(payments)
    .where(eq(payments.recruiterId, user.id))
    .orderBy(desc(payments.createdAt)).limit(10);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">Workspace settings</h1>
        <p className="mt-2 break-words text-slate-600">{user.name} · {user.email}</p>
      </header>
      <section className="rounded-3xl bg-gradient-to-br from-slate-950 to-teal-950 p-6 text-white sm:p-9">
        <div className="flex items-center gap-3 text-sm font-medium text-teal-200">
          <CreditCard size={20} /> SSLCommerz sandbox
        </div>
        <h2 className="mt-6 text-3xl font-semibold">BDT {amountBdt}</h2>
        <p className="mt-2 text-slate-200">Test checkout only. No real charge or change to your account.</p>
        <form method="post" action="/api/payments">
          <button disabled={!ready} className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-teal-200 px-5 py-3 font-semibold text-slate-950 hover:bg-teal-100 disabled:cursor-not-allowed disabled:opacity-60">
            Start test payment <ArrowUpRight size={18} />
          </button>
        </form>
        {!ready && <p className="mt-4 text-sm text-amber-100">Set the sandbox store ID, password and app URL in .env, then restart HireFlow.</p>}
      </section>
      <section className="rounded-3xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Recent test payments</h2>
        {history.length === 0 && <p className="mt-2 text-sm text-slate-500">Your first checkout will appear here.</p>}
        <ul className="mt-3 divide-y divide-slate-100">
          {history.map(payment => (
            <li key={payment.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div>
                <p className="font-medium">BDT {payment.amountBdt} · <span className="font-mono text-sm">#{payment.id.slice(-8)}</span></p>
                <p className="text-sm text-slate-500">{payment.createdAt.toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })} Dhaka</p>
              </div>
              <span className={payment.status === "verified" ? "text-teal-700" : "text-slate-600"}>{labels[payment.status]}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
