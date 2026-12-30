export const DEFAULT_BASE_URL: string;

export interface ClientOptions {
  apiKey?: string;
  baseUrl?: string;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}

export interface RequestOptions {
  idempotencyKey?: string;
  auth?: boolean;
}

export class SocialMediaScraperError extends Error {
  status: number;
  code: string;
  body: unknown;
}

export class SocialMediaScraperClient {
  apiKey: string;
  baseUrl: string;
  constructor(options?: ClientOptions);
  get(path: string, params?: Record<string, unknown>, options?: RequestOptions): Promise<unknown>;
  getOpenApiSpec(): Promise<unknown>;
  getRequest(requestId: string): Promise<unknown>;
  tiktokProfile(params: { handle?: string; user_id?: string; cache_max_age?: string }, opts?: RequestOptions): Promise<unknown>;
  tiktokProfileVideos(params: Record<string, unknown>, opts?: RequestOptions): Promise<unknown>;
  tiktokTranscript(params: { url: string }, opts?: RequestOptions): Promise<unknown>;
  tiktokComments(params: Record<string, unknown>, opts?: RequestOptions): Promise<unknown>;
  tiktokAdLibrary(params: Record<string, unknown>, opts?: RequestOptions): Promise<unknown>;
  instagramProfile(params: { handle: string; cache_max_age?: string }, opts?: RequestOptions): Promise<unknown>;
  instagramPosts(params: Record<string, unknown>, opts?: RequestOptions): Promise<unknown>;
  youtubeProfile(params: Record<string, unknown>, opts?: RequestOptions): Promise<unknown>;
  youtubeTranscript(params: { url: string }, opts?: RequestOptions): Promise<unknown>;
  redditSearch(params: Record<string, unknown>, opts?: RequestOptions): Promise<unknown>;
  twitterProfile(params: { handle: string }, opts?: RequestOptions): Promise<unknown>;
  metaAdLibraryCompanies(params: { query: string }, opts?: RequestOptions): Promise<unknown>;
  googleAdLibraryAdvertisers(params: { query: string }, opts?: RequestOptions): Promise<unknown>;
  linkedinAdsSearch(params: Record<string, unknown>, opts?: RequestOptions): Promise<unknown>;
}

export default SocialMediaScraperClient;
