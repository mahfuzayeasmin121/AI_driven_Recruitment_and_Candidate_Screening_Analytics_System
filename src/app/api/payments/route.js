import { randomBytes } from "node:crypto";
import { and, eq } from "drizzle-orm";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { sandboxPayments as payments } from "@/lib/schema";
import { amountBdt, checkout, settings } from "@/lib/sslcommerz";

export async function POST(request) {
  const user = await getCurrentUser();
  if (user?.role !== "ADMIN") return new Response(null, { status: 403 });
  const config = settings();
  if (!config) return new Response("Sandbox is not configured", { status: 503 });
  if (request.headers.get("origin") !== config.origin) {
    return new Response("Open HireFlow at the configured APP_URL.", { status: 403 });
  }
  const id = randomBytes(15).toString("hex");
  await db.insert(payments).values({ id, recruiterId: user.id, amountBdt });
  try {
    return Response.redirect(await checkout(config, id), 303);
  } catch {
    await db.update(payments).set({ status: "unavailable" })
      .where(and(eq(payments.id, id), eq(payments.status, "pending")));
    return Response.redirect(config.origin + "/dashboard/settings", 303);
  }
}
