import assert from "node:assert/strict";
import test from "node:test";
import { calculateFee } from "../src/calc.mjs";

test("calculateFee computes Stripe US forward fee and net accurately", () => {
  const r = calculateFee(100, "stripe_us");
  assert.equal(r.fee, 3.2);
  assert.equal(r.net_received, 96.8);
  assert.equal(r.charge_to_keep_amount, 103.3);
});

test("calculateFee rejects non-positive amount", () => {
  assert.throws(() => calculateFee(0, "stripe_us"));
});
