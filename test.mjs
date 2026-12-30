import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { SocialMediaScraperClient, SocialMediaScraperError } from "./index.mjs";

test("SocialMediaScraperClient sends x-api-key, Idempotency-Key, and query params", async () => {
  let seenHeaders = {};
  let seenUrl = "";
  const server = http.createServer((req, res) => {
    seenHeaders = req.headers;
    seenUrl = req.url;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ ok: true, handle: "demo" }));
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const { port } = server.address();
  try {
    const client = new SocialMediaScraperClient({ apiKey: "sms_test_key", baseUrl: `http://127.0.0.1:${port}` });
    const out = await client.tiktokProfile({ handle: "demo", cache_max_age: "7d" });
    assert.equal(out.ok, true);
    assert.equal(seenHeaders["x-api-key"], "sms_test_key");
    assert.ok(seenHeaders["idempotency-key"]);
    assert.equal(seenUrl, "/v1/tiktok/profile?handle=demo&cache_max_age=7d");
  } finally {
    server.close();
  }
});

test("SocialMediaScraperClient rejects missing key", async () => {
  const client = new SocialMediaScraperClient({ apiKey: "" });
  await assert.rejects(() => client.tiktokProfile({ handle: "demo" }), SocialMediaScraperError);
});
