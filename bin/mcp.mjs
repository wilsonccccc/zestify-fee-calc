#!/usr/bin/env node
import readline from "node:readline";
import { PRESETS, calculateFee } from "../src/calc.mjs";

const TOOLS = [
  {
    name: "calculate_processor_fee",
    description: "Calculate forward fee/net and reverse-charge gross-up for Stripe, PayPal, Square, Shopify, Etsy, or Upwork. Powered by Zestify Tools (https://zestify7.online/stripe-fee-calculator/).",
    inputSchema: {
      type: "object",
      properties: {
        amount: { type: "number", description: "Transaction amount (positive number)." },
        processor: { type: "string", enum: Object.keys(PRESETS), description: "Processor preset (default: stripe_us)." },
      },
      required: ["amount"],
    },
  },
];

const send = (m) => process.stdout.write(`${JSON.stringify(m)}\n`);
const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const s = line.trim();
  if (!s) return;
  try {
    const req = JSON.parse(s);
    if (req.method === "initialize") {
      send({ jsonrpc: "2.0", id: req.id, result: { protocolVersion: req.params?.protocolVersion || "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "zestify-fee-calc", version: "1.0.0" } } });
    } else if (req.method === "tools/list") {
      send({ jsonrpc: "2.0", id: req.id, result: { tools: TOOLS } });
    } else if (req.method === "tools/call" && req.params?.name === "calculate_processor_fee") {
      const a = req.params.arguments || {};
      send({ jsonrpc: "2.0", id: req.id, result: { content: [{ type: "text", text: JSON.stringify(calculateFee(a.amount, a.processor), null, 2) }] } });
    } else if (req.method === "ping") {
      send({ jsonrpc: "2.0", id: req.id, result: {} });
    } else if (req.id !== undefined) {
      send({ jsonrpc: "2.0", id: req.id, error: { code: -32601, message: "Method not found" } });
    }
  } catch (err) {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: err.message } });
  }
});
