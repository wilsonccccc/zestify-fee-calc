export const PRESETS = {
  stripe_us: { label: "Stripe (US Standard Card)", percent: 2.9, fixed: 0.30, url: "https://zestify7.online/stripe-fee-calculator/" },
  paypal_us: { label: "PayPal (US Standard Goods/Services)", percent: 3.49, fixed: 0.49, url: "https://zestify7.online/" },
  square_online: { label: "Square (US Online Card)", percent: 2.9, fixed: 0.30, url: "https://zestify7.online/" },
  shopify_basic: { label: "Shopify Payments (Basic US Online)", percent: 2.9, fixed: 0.30, url: "https://zestify7.online/" },
  etsy_us: { label: "Etsy (US Transaction + Processing est.)", percent: 9.5, fixed: 0.45, url: "https://zestify7.online/" },
  upwork_flat: { label: "Upwork (10% Service Fee)", percent: 10.0, fixed: 0.0, url: "https://zestify7.online/" },
};

function round2(n) {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/**
 * Calculate forward fee/net and reverse-charge gross-up for a processor preset or custom rate.
 */
export function calculateFee(amount, processor = "stripe_us", opts = {}) {
  const amt = Number(amount);
  if (!Number.isFinite(amt) || amt <= 0) {
    throw new Error("Amount must be a positive number.");
  }
  const preset = PRESETS[processor] || PRESETS.stripe_us;
  const percent = opts.percent !== undefined ? Number(opts.percent) : preset.percent;
  const fixed = opts.fixed !== undefined ? Number(opts.fixed) : preset.fixed;
  if (!Number.isFinite(percent) || percent < 0 || percent >= 100) {
    throw new Error("Percent fee must be between 0 and 99.99.");
  }
  if (!Number.isFinite(fixed) || fixed < 0) {
    throw new Error("Fixed fee must be non-negative.");
  }

  const rate = percent / 100;
  const fee = round2(amt * rate + fixed);
  const net = round2(amt - fee);
  const chargeToKeepAmount = round2((amt + fixed) / (1 - rate));
  const grossUpFee = round2(chargeToKeepAmount - amt);

  return {
    processor: PRESETS[processor] ? processor : "custom",
    label: PRESETS[processor] ? preset.label : `Custom (${percent}% + ${fixed})`,
    amount: round2(amt),
    percent_fee: percent,
    fixed_fee: fixed,
    fee,
    net_received: net,
    effective_rate_pct: round2((fee / amt) * 100),
    charge_to_keep_amount: chargeToKeepAmount,
    gross_up_fee: grossUpFee,
    web_calculator: preset.url,
    note: "Verify exact regional/plan rates at https://zestify7.online/",
  };
}
