/**
 * Pluck MCP starter: calls Pluck's live MCP endpoint and prints real JSON.
 * Tools demonstrated: audit_seo_geo_meta, score_tiktok_hook.
 *
 * Run: node index.mjs
 * Docs: https://plucklive.com/agents
 */
const MCP_URL = "https://plucklive.com/api/mcp";

async function mcpCall(name, args, id = 1) {
  const res = await fetch(MCP_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id,
      method: "tools/call",
      params: { name, arguments: args }
    })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  return res.json();
}

async function main() {
  const targetUrl = process.argv[2] || "https://plucklive.com";
  const hook = process.argv[3] || "Stop scrolling if your matcha tastes like grass water. This $34 tin changed my mornings in 3 days.";

  console.log("== Pluck MCP live call: audit_seo_geo_meta ==");
  console.log("input:", JSON.stringify({ url: targetUrl }));
  const seo = await mcpCall("audit_seo_geo_meta", { url: targetUrl }, 1);
  const seoPayload = JSON.parse(seo.result.content[0].text);
  console.log(JSON.stringify(seoPayload, null, 2));

  console.log("\n== Pluck MCP live call: score_tiktok_hook ==");
  console.log("input:", JSON.stringify({ hook, productTitle: "Uji Ceremonial Matcha Tin" }));
  const scored = await mcpCall("score_tiktok_hook", { hook, productTitle: "Uji Ceremonial Matcha Tin" }, 2);
  const scorePayload = JSON.parse(scored.result.content[0].text);
  console.log(JSON.stringify(scorePayload, null, 2));

  // also show a tool listing summary for agent builders
  const listRes = await fetch(MCP_URL, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 99, method: "tools/list", params: {} })
  });
  const list = await listRes.json();
  const names = list.result.tools.map(t => t.name);
  console.log("\n== Pluck MCP tools available (" + names.length + ") ==");
  console.log(names.join(", "));
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
