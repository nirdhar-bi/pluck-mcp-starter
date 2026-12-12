# Pluck MCP Starter (TikTok Shop + Ecommerce)

A clean, runnable starter kit that calls Pluck's live MCP endpoint and demonstrates real ecommerce / TikTok Shop workflows:
- `audit_seo_geo_meta` for SEO + AI/GEO readiness on a storefront URL
- `score_tiktok_hook` for a 3-second TikTok Shop opening hook score (0-3)

Built as an open-source example for a Pluck Taskmarket bounty.

## Links
- Pluck home: https://plucklive.com
- Pluck for agents / MCP docs: https://plucklive.com/agents
- MCP endpoint: `https://plucklive.com/api/mcp`

## Quick start (Claude Code / Cursor MCP)

Add Pluck as an HTTP MCP server:

```bash
claude mcp add --transport http pluck https://plucklive.com/api/mcp
```

Then ask your agent to call tools like `audit_seo_geo_meta`, `score_tiktok_hook`, `extract_shopify_product`, `tiktok_campaign_pack`, or `full_store_audit`.

## Run the live demo script

Requires Node.js 18+ (uses built-in `fetch`).

```bash
npm install   # no dependencies, but keeps the workflow familiar
node index.mjs
```

Or pass your own URL and hook:

```bash
node index.mjs "https://plucklive.com" "Stop scrolling if your matcha tastes like grass water. This $34 tin changed my mornings in 3 days."
```

### Exact command I ran (live, against plucklive.com)

```bash
node index.mjs
```

### Live output (3 lines, from plucklive.com)

```text
== Pluck MCP live call: audit_seo_geo_meta ==
input: {"url":"https://plucklive.com"}
  "seoGeoScore": 76,
```

Full real JSON output captured from the live run is in [`sample-output.json`](./sample-output.json).

## What the script shows

- How to call the Pluck MCP JSON-RPC endpoint (`tools/call`) with plain Node.js.
- Real `audit_seo_geo_meta` JSON from `https://plucklive.com` (score, grade, JSON-LD types, llms.txt, fixes, x402 endpoint).
- Real `score_tiktok_hook` JSON (score/verdict/probabilities/engine/latency/x402 endpoint) for a TikTok Shop hook.
- Discovery of all available Pluck MCP tools (26 tools at capture time).

## Notes

- The demo uses Pluck's live public MCP tools (read-only). Some tools also expose x402-priced endpoints (see `x402Endpoint` in responses).
- No API key required for these MCP demo calls.
- License: MIT (see [LICENSE](./LICENSE)).
