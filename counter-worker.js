// Fancy Fonts — anonymous visit counter (Cloudflare Worker)
//
// Deployed at: https://fancy-fonts-counter.tecspypie.workers.dev
// Storage: a single Workers KV namespace ("fancy-fonts-stats"), bound as STATS.
//
// It stores ONE integer ("count") and nothing else — no IPs, no user agents,
// no cookies, and nothing the visitor types. The app pings /hit once per
// browser session to increment, and reads /count without incrementing.

export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Cache-Control": "no-store"
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    const url = new URL(request.url);
    let n = parseInt((await env.STATS.get("count")) || "0", 10);
    if (!Number.isFinite(n)) n = 0;
    if (url.pathname === "/hit") {
      n = n + 1;
      await env.STATS.put("count", String(n));
    }
    return new Response(JSON.stringify({ count: n }), {
      status: 200,
      headers: { ...cors, "Content-Type": "application/json" }
    });
  }
};
