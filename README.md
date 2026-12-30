# `socialmediascraper` — Official JavaScript/TypeScript SDK & CLI

Zero-dependency JavaScript/TypeScript SDK and CLI for **[Social Media Scraper](https://socialmediascraper.org/)** — **197 live public social media API operations across 25 platforms** (TikTok, Instagram, YouTube, Facebook & Meta Ad Library, Reddit, X/Twitter, LinkedIn Ads, Threads, Google Ads Transparency, TikTok Shop, Amazon Shop, GitHub, and more). New accounts start with **200 free starter credits**.

## Install

```bash
npm install socialmediascraper
```

## Quick Start

```js
import { SocialMediaScraperClient } from "socialmediascraper";

const client = new SocialMediaScraperClient({
  apiKey: process.env.SOCIALMEDIASCRAPER_API_KEY,
});

const profile = await client.tiktokProfile({ handle: "stoolpresidente", cache_max_age: "7d" });
const ads = await client.metaAdLibraryCompanies({ query: "notion" });
const transcript = await client.youtubeTranscript({ url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" });
```

## CLI & Hosted OAuth MCP

```bash
npx socialmediascraper setup-mcp
npx socialmediascraper query /v1/tiktok/profile handle=stoolpresidente
```

## Social Media Scraper SDK Ecosystem

| Language / Runtime | Package | Repository |
| --- | --- | --- |
| JavaScript / TypeScript + CLI (npm) | [`socialmediascraper`](https://www.npmjs.com/package/socialmediascraper) | [`socialmediascraper-org/socialmediascraper-js`](https://github.com/socialmediascraper-org/socialmediascraper-js) |
| MCP Setup & Workflow Helper (npm) | [`socialmediascraper-mcp`](https://www.npmjs.com/package/socialmediascraper-mcp) | [`socialmediascraper-org/socialmediascraper-mcp`](https://github.com/socialmediascraper-org/socialmediascraper-mcp) |
| Vercel AI SDK Tools (npm) | [`socialmediascraper-ai-sdk-tools`](https://www.npmjs.com/package/socialmediascraper-ai-sdk-tools) | [`socialmediascraper-org/socialmediascraper-ai-sdk-tools`](https://github.com/socialmediascraper-org/socialmediascraper-ai-sdk-tools) |
| n8n Community Node (npm) | [`n8n-nodes-socialmediascraper`](https://www.npmjs.com/package/n8n-nodes-socialmediascraper) | [`socialmediascraper-org/n8n-nodes-socialmediascraper`](https://github.com/socialmediascraper-org/n8n-nodes-socialmediascraper) |
| Universal TypeScript (JSR / Deno / Bun) | [`@socialmediascraper-org/socialmediascraper`](https://jsr.io/@socialmediascraper-org/socialmediascraper) | [`socialmediascraper-org/socialmediascraper-ts`](https://github.com/socialmediascraper-org/socialmediascraper-ts) |
| Python 3.9+ SDK & CLI (PyPI) | [`socialmediascraper`](https://pypi.org/project/socialmediascraper/) | [`socialmediascraper-org/socialmediascraper-python`](https://github.com/socialmediascraper-org/socialmediascraper-python) |
| LangChain Integration (PyPI) | [`socialmediascraper-langchain`](https://pypi.org/project/socialmediascraper-langchain/) | [`socialmediascraper-org/socialmediascraper-langchain`](https://github.com/socialmediascraper-org/socialmediascraper-langchain) |
| Ruby (RubyGems) | [`socialmediascraper`](https://rubygems.org/gems/socialmediascraper) | [`socialmediascraper-org/socialmediascraper-ruby`](https://github.com/socialmediascraper-org/socialmediascraper-ruby) |
| Go 1.21+ (pkg.go.dev) | [`github.com/socialmediascraper-org/socialmediascraper-go`](https://pkg.go.dev/github.com/socialmediascraper-org/socialmediascraper-go) | [`socialmediascraper-org/socialmediascraper-go`](https://github.com/socialmediascraper-org/socialmediascraper-go) |
| PHP 8.1+ (Packagist) | [`socialmediascraper-org/socialmediascraper-php`](https://packagist.org/packages/socialmediascraper-org/socialmediascraper-php) | [`socialmediascraper-org/socialmediascraper-php`](https://github.com/socialmediascraper-org/socialmediascraper-php) |
| Dart / Flutter (pub.dev) | [`socialmediascraper`](https://pub.dev/packages/socialmediascraper) | [`socialmediascraper-org/socialmediascraper-dart`](https://github.com/socialmediascraper-org/socialmediascraper-dart) |
| .NET / C# (NuGet) | [`SocialMediaScraper`](https://www.nuget.org/packages/SocialMediaScraper) | [`socialmediascraper-org/socialmediascraper-dotnet`](https://github.com/socialmediascraper-org/socialmediascraper-dotnet) |
| D (DUB) | [`socialmediascraper`](https://code.dlang.org/packages/socialmediascraper) | [`socialmediascraper-org/socialmediascraper-d`](https://github.com/socialmediascraper-org/socialmediascraper-d) |
| Lua (LuaRocks) | [`socialmediascraper`](https://luarocks.org/modules/ningmengdev/socialmediascraper) | [`socialmediascraper-org/socialmediascraper-lua`](https://github.com/socialmediascraper-org/socialmediascraper-lua) |
| Swift (Swift Package Index) | [`socialmediascraper-swift`](https://swiftpackageindex.com/socialmediascraper-org/socialmediascraper-swift) | [`socialmediascraper-org/socialmediascraper-swift`](https://github.com/socialmediascraper-org/socialmediascraper-swift) |
| Nim (Nimble) | [`socialmediascraper`](https://nimble.directory/pkg/socialmediascraper) | [`socialmediascraper-org/socialmediascraper-nim`](https://github.com/socialmediascraper-org/socialmediascraper-nim) |

## Links

- **Homepage:** [https://socialmediascraper.org/](https://socialmediascraper.org/)
- **197-Operation API Directory (25 Platforms):** [https://socialmediascraper.org/apis/](https://socialmediascraper.org/apis/)
- **Hosted OAuth MCP Setup:** [https://socialmediascraper.org/mcp/](https://socialmediascraper.org/mcp/)
- **AI Agent Skills & Workflows:** [https://socialmediascraper.org/solutions/ai-agents/](https://socialmediascraper.org/solutions/ai-agents/)
- **Pay-As-You-Go Pricing:** [https://socialmediascraper.org/pricing/](https://socialmediascraper.org/pricing/)
- **OpenAPI 3.1 Specification:** [https://socialmediascraper.org/openapi.json](https://socialmediascraper.org/openapi.json)

