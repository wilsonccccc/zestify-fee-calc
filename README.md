# zestify-fee-calc

Zero-dependency CLI & MCP server for calculating payment processor fees and reverse-charge gross-up amounts (`Stripe`, `PayPal`, `Square`, `Shopify`, `Etsy`, `Upwork`).

Want all **28 free browser calculators & PDF invoice generator**? Visit **[Zestify Tools](https://zestify7.online/)** or the **[Stripe Fee Calculator](https://zestify7.online/stripe-fee-calculator/)**.

## Quick Start

```bash
npx zestify-fee-calc 100 stripe_us
npx zestify-fee-calc 250 paypal_us --json
npx zestify-fee-calc --list
```

## MCP Server

```json
{
  "mcpServers": {
    "zestify-fee-calc": {
      "command": "npx",
      "args": ["-y", "--package=zestify-fee-calc", "zestify-fee-mcp"]
    }
  }
}
```

## License

MIT — Built by [Zestify Tools](https://zestify7.online/).
