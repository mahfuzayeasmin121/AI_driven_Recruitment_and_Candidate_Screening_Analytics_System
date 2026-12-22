import https from "node:https";

const sandbox = "https://sandbox.sslcommerz.com";
export const amountBdt = 100;

export function settings() {
  const store_id = process.env.SSLCOMMERZ_STORE_ID;
  const store_passwd = process.env.SSLCOMMERZ_STORE_PASSWORD;
  const origin = process.env.APP_URL?.replace(/\/$/, "");
  if (!store_id || !store_passwd || !URL.canParse(origin)) return null;
  const url = new URL(origin);
  if (origin !== url.origin || !(url.protocol === "https:" ||
    (url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname)))) return null;
  return { origin, credentials: { store_id, store_passwd } };
}

export async function checkout({ origin, credentials }, id) {
  const callback = origin + "/api/payments/callback?event=";
  const response = await fetch(sandbox + "/gwprocess/v4/api.php", {
    method: "POST",
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
    body: new URLSearchParams({
      ...credentials, tran_id: id, total_amount: String(amountBdt), currency: "BDT",
      success_url: callback + "success", fail_url: callback + "failed",
      cancel_url: callback + "cancelled", ipn_url: callback + "ipn",
      shipping_method: "NO", num_of_item: "1",
      product_name: "HireFlow test checkout", product_category: "Software",
      product_profile: "general", cus_name: "Test Recruiter",
      cus_email: "test@example.com", cus_phone: "01700000000",
      cus_add1: "Test address", cus_city: "Dhaka", cus_postcode: "1200",
      cus_country: "Bangladesh",
    }),
  });
  if (!response.ok) throw new Error("Gateway unavailable");
  const result = await response.json();
  const url = new URL(result.GatewayPageURL);
  if (result.status !== "SUCCESS" || url.origin !== sandbox) throw new Error("Invalid checkout");
  return url;
}

// Keep the validator's credential-bearing query out of Next.js fetch diagnostics.
export function validatePayment(credentials, val_id) {
  const url = new URL("/validator/api/validationserverAPI.php", sandbox);
  url.search = new URLSearchParams({ ...credentials, val_id, format: "json", v: "1" });
  return new Promise((resolve, reject) => {
    https.get(url, { signal: AbortSignal.timeout(12000) }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", chunk => { body += chunk; });
      res.on("error", reject);
      res.on("end", () => {
        if (res.statusCode !== 200) return reject(new Error("Validator unavailable"));
        try { resolve(JSON.parse(body)); } catch (error) { reject(error); }
      });
    }).on("error", reject);
  });
}

export function matchesPayment(payment, result, validationId) {
  return ["VALID", "VALIDATED"].includes(result.status) &&
    result.tran_id === payment.id && result.val_id === validationId &&
    result.currency === "BDT" && String(result.risk_level) === "0" &&
    /^\d+(\.\d{1,2})?$/.test(result.amount) &&
    Number(result.amount) === payment.amountBdt;
}
