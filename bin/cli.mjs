#!/usr/bin/env node
import { PRESETS, calculateFee } from "../src/calc.mjs";

const args = process.argv.slice(2);
const asJson = args.includes("--json");
const listMode = args.includes("--list");

if (listMode) {
  console.log(Object.entries(PRESETS).map(([k, v]) => `${k}: ${v.label} (${v.percent}% + ${v.fixed})`).join("\n"));
  process.exit(0);
}

const clean = args.filter((a) => a !== "--json");
const amount = Number(clean[0]);
const processor = clean[1] || "stripe_us";

if (!Number.isFinite(amount) || amount <= 0 || args.includes("-h") || args.includes("--help")) {
  console.log(`zestify-fee-calc — Free payment & marketplace fee calculator

Usage:
  zestify-fee-calc <amount> [preset] [--json]
  zestify-fee-calc --list

Presets: ${Object.keys(PRESETS).join(", ")}
Web UI: https://zestify7.online/stripe-fee-calculator/`);
  process.exit(!Number.isFinite(amount) ? 1 : 0);
}

const res = calculateFee(amount, processor);
if (asJson) {
  console.log(JSON.stringify(res, null, 2));
} else {
  console.log(`${res.label} — Amount: ${res.amount.toFixed(2)}`);
  console.log(`  Fee: ${res.fee.toFixed(2)} (${res.effective_rate_pct}%) | Net received: ${res.net_received.toFixed(2)}`);
  console.log(`  To keep ${res.amount.toFixed(2)} net, charge: ${res.charge_to_keep_amount.toFixed(2)}`);
  console.log(`\nBrowser calculator (28 free tools): ${res.web_calculator}`);
}
