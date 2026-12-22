import { test } from "node:test";
import assert from "node:assert/strict";
import { checkout, matchesPayment } from "../src/lib/sslcommerz.js";

const payment = { id: "order", amountBdt: 100 };
const valid = {
  status: "VALID", tran_id: payment.id, val_id: "reference",
  amount: "100.00", currency: "BDT", risk_level: "0",
};

test("accepts only verified, low-risk payments for the expected order", () => {
  for (const status of ["VALID", "VALIDATED"]) {
    assert.ok(matchesPayment(payment, { ...valid, status }, valid.val_id));
  }
  for (const mismatch of [
    { status: "FAILED" }, { risk_level: 1 }, { risk_level: undefined },
    { tran_id: "other" }, { amount: "99.99" }, { amount: "1e2" },
    { currency: "USD" }, { val_id: "wrong" },
  ]) {
    assert.equal(matchesPayment(payment, { ...valid, ...mismatch }, valid.val_id), false);
  }
});

test("creates a sandbox session and restricts redirects to the sandbox", async t => {
  const config = { origin: "https://example.com", credentials: {} };
  let destination = "https://sandbox.sslcommerz.com/checkout";
  t.mock.method(globalThis, "fetch", async (url, { body }) => {
    assert.equal(url, "https://sandbox.sslcommerz.com/gwprocess/v4/api.php");
    assert.equal(body.get("total_amount"), "100");
    assert.equal(body.get("tran_id"), payment.id);
    assert.equal(body.get("ipn_url"), "https://example.com/api/payments/callback?event=ipn");
    return Response.json({ status: "SUCCESS", GatewayPageURL: destination });
  });
  assert.equal((await checkout(config, payment.id)).href, destination);
  destination = "https://example.com/checkout";
  await assert.rejects(checkout(config, payment.id), /Invalid checkout/);
});
