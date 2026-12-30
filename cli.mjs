#!/usr/bin/env node
import { SocialMediaScraperClient } from "./index.mjs";

const args = process.argv.slice(2);
const cmd = args[0];

if (!cmd || cmd === "-h" || cmd === "--help") {
  console.log(`socialmediascraper — CLI for https://socialmediascraper.org/

Commands:
  socialmediascraper query <path> [key=value ...]   Call any /v1/<platform>/<resource> endpoint
  socialmediascraper setup-mcp                      Print Claude Code, Codex & Cursor MCP setup commands
`);
  process.exit(0);
}

if (cmd === "setup-mcp") {
  console.log(`# Claude Code (Hosted OAuth MCP — zero API key copy)
claude mcp add --transport http socialmediascraper https://socialmediascraper.org/mcp

# Codex
codex mcp add socialmediascraper --url https://socialmediascraper.org/mcp
codex mcp login socialmediascraper

# Full 1-click installers (Cursor / VS Code / Windsurf / Claude Desktop / n8n):
# https://socialmediascraper.org/mcp/#setup`);
  process.exit(0);
}

if (cmd === "query") {
  const path = args[1];
  if (!path) {
    console.error("Usage: socialmediascraper query /v1/tiktok/profile handle=stoolpresidente");
    process.exit(2);
  }
  const params = {};
  for (const token of args.slice(2)) {
    const idx = token.indexOf("=");
    if (idx > 0) params[token.slice(0, idx)] = token.slice(idx + 1);
  }
  const client = new SocialMediaScraperClient();
  const data = await client.get(path, params);
  console.log(JSON.stringify(data, null, 2));
  process.exit(0);
}

console.error(`Unknown command: ${cmd}`);
process.exit(2);
