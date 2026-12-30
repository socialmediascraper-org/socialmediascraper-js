/**
 * Official zero-dependency JavaScript / TypeScript SDK for Social Media Scraper
 * (https://socialmediascraper.org/). Covers all 197 operations across 25 platforms.
 */

export const DEFAULT_BASE_URL = "https://socialmediascraper.org";

export class SocialMediaScraperError extends Error {
  constructor(message, { status = 0, code = "api_error", body = null } = {}) {
    super(message);
    this.name = "SocialMediaScraperError";
    this.status = status;
    this.code = code;
    this.body = body;
  }
}

function makeUuid() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
    return globalThis.crypto.randomUUID();
  }
  return `sms-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export class SocialMediaScraperClient {
  constructor({ apiKey, baseUrl = DEFAULT_BASE_URL, fetchImpl = globalThis.fetch, timeoutMs = 30000 } = {}) {
    this.apiKey = apiKey || (typeof process !== "undefined" ? process.env?.SOCIALMEDIASCRAPER_API_KEY || "" : "");
    this.baseUrl = String(baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, "");
    this.fetchImpl = fetchImpl;
    this.timeoutMs = timeoutMs;
  }

  /** Call any of the 197 GET /v1/<platform>/<resource> operations. */
  async get(path, params = {}, { idempotencyKey, auth = true } = {}) {
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(params || {})) {
      if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
    }
    const query = qs.toString();
    const url = `${this.baseUrl}${cleanPath}${query ? `?${query}` : ""}`;
    const headers = {
      "Accept": "application/json",
      "User-Agent": "socialmediascraper-js/1.0.0",
      "Idempotency-Key": idempotencyKey || makeUuid(),
    };
    if (auth) {
      if (!this.apiKey) {
        throw new SocialMediaScraperError(
          "Missing API key. Pass { apiKey } or set SOCIALMEDIASCRAPER_API_KEY.",
          { status: 401, code: "missing_api_key" },
        );
      }
      headers["x-api-key"] = this.apiKey;
    }
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), this.timeoutMs) : null;
    try {
      const res = await this.fetchImpl(url, { method: "GET", headers, signal: controller?.signal });
      const text = await res.text();
      let data = null;
      try { data = text ? JSON.parse(text) : null; } catch { data = text; }
      if (!res.ok) {
        const msg = (data && typeof data === "object" && (data.error?.message || data.message || data.error)) || `HTTP ${res.status}`;
        throw new SocialMediaScraperError(String(msg), { status: res.status, body: data });
      }
      return data;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  /** Fetch live OpenAPI 3.1 catalog (no key required). */
  getOpenApiSpec() { return this.get("/openapi.json", {}, { auth: false }); }

  /** Check status of a pending/uncertain request by request_id. */
  getRequest(requestId) { return this.get(`/v1/requests/${encodeURIComponent(requestId)}`); }

  // High-frequency typed helpers across core platforms
  tiktokProfile(params, opts) { return this.get("/v1/tiktok/profile", params, opts); }
  tiktokProfileVideos(params, opts) { return this.get("/v1/tiktok/profile_videos", params, opts); }
  tiktokTranscript(params, opts) { return this.get("/v1/tiktok/transcript", params, opts); }
  tiktokComments(params, opts) { return this.get("/v1/tiktok/comments", params, opts); }
  tiktokAdLibrary(params, opts) { return this.get("/v1/tiktok/ad_library_search", params, opts); }
  instagramProfile(params, opts) { return this.get("/v1/instagram/profile", params, opts); }
  instagramPosts(params, opts) { return this.get("/v1/instagram/posts", params, opts); }
  youtubeProfile(params, opts) { return this.get("/v1/youtube/profile", params, opts); }
  youtubeTranscript(params, opts) { return this.get("/v1/youtube/transcript", params, opts); }
  redditSearch(params, opts) { return this.get("/v1/reddit/search", params, opts); }
  twitterProfile(params, opts) { return this.get("/v1/twitter/profile", params, opts); }
  metaAdLibraryCompanies(params, opts) { return this.get("/v1/facebook/adlibrary_search_companies", params, opts); }
  googleAdLibraryAdvertisers(params, opts) { return this.get("/v1/google/adlibrary_advertisers_search", params, opts); }
  linkedinAdsSearch(params, opts) { return this.get("/v1/linkedin/ads_search", params, opts); }
}

export default SocialMediaScraperClient;
