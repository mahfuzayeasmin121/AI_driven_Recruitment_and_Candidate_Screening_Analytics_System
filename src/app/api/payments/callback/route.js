import { and, eq, ne } from "drizzle-orm";
import { db } from "@/lib/db";
import { sandboxPayments as payments } from "@/lib/schema";
import { matchesPayment, settings, validatePayment } from "@/lib/sslcommerz";

export async function POST(request) {
  const config = settings();
  if (!config) return new Response(null, { status: 503 });
  const event = new URL(request.url).searchParams.get("event");
  const form = await request.formData().catch(() => null);
  const id = form?.get("tran_id");
  const val = form?.get("val_id");
  const done = (status = 200) => event === "ipn"
    ? new Response(null, { status })
    : Response.redirect(config.origin + "/dashboard/settings", 303);

  if (!/^[a-f0-9]{30}$/.test(id)) return done(400);
  const [payment] = await db.select().from(payments).where(eq(payments.id, id));
  if (!payment) return done(404);
  if (payment.status === "verified") return done();

  // Unverified browser outcomes are informational. A later IPN can confirm payment.
  if (["failed", "cancelled"].includes(event)) {
    await db.update(payments).set({ status: event })
      .where(and(eq(payments.id, id), eq(payments.status, "pending")));
    return done();
  }
  if (!["success", "ipn"].includes(event) || typeof val !== "string" || !val || val.length > 100) {
    return done(400);
  }
  let result;
  try {
    result = await validatePayment(config.credentials, val);
  } catch {
    return done(503);
  }
  if (!matchesPayment(payment, result, val)) return done(400);
  await db.update(payments).set({ status: "verified", validationId: val })
    .where(and(eq(payments.id, id), ne(payments.status, "verified")));
  return done();
}
