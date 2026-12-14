// Google Search Console / Indexing API 封装。
// 不引入第三方依赖：用 node:crypto 直接签发 RS256 JWT 换取 service account access token。
import crypto from "node:crypto";

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SC = "https://searchconsole.googleapis.com/webmasters/v3";
const INDEXING = "https://indexing.googleapis.com/v3";
const SCOPES =
  "https://www.googleapis.com/auth/webmasters https://www.googleapis.com/auth/indexing";

interface ServiceAccount {
  client_email: string;
  private_key: string;
}

export function gscConfigured(): boolean {
  return Boolean(process.env.GSC_CREDENTIALS);
}

export function gscSiteUrl(): string {
  return process.env.GSC_SITE_URL || "https://www.gdyfilm.com/";
}

let cached: { token: string; exp: number } | null = null;

function b64url(o: unknown): string {
  return Buffer.from(JSON.stringify(o)).toString("base64url");
}

export async function getAccessToken(): Promise<string> {
  const raw = process.env.GSC_CREDENTIALS;
  if (!raw) throw new Error("GSC_CREDENTIALS 未配置");
  if (cached && cached.exp > Date.now() + 60_000) return cached.token;

  let creds: ServiceAccount;
  try {
    creds = JSON.parse(raw) as ServiceAccount;
  } catch {
    throw new Error("GSC_CREDENTIALS 不是合法的服务账号 JSON");
  }
  if (!creds.client_email || !creds.private_key)
    throw new Error("GSC_CREDENTIALS 缺少 client_email 或 private_key");

  const now = Math.floor(Date.now() / 1000);
  const input = `${b64url({ alg: "RS256", typ: "JWT" })}.${b64url({
    iss: creds.client_email,
    scope: SCOPES,
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600,
  })}`;
  const sig = crypto.sign(
    "RSA-SHA256",
    Buffer.from(input),
    creds.private_key.replace(/\\n/g, "\n")
  );
  const assertion = `${input}.${sig.toString("base64url")}`;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`换取 Google token 失败（${res.status}）：${data.error_description || data.error || res.statusText}`);
  cached = { token: data.access_token, exp: Date.now() + (data.expires_in || 3600) * 1000 };
  return cached.token;
}

async function googleFetch(url: string, init: RequestInit = {}) {
  const token = await getAccessToken();
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

const enc = (s: string) => encodeURIComponent(s);

/** 网址检查：返回 GSC 判定的收录状态、上次抓取时间、canonical 等 */
export async function inspectUrl(url: string, siteUrl = gscSiteUrl()) {
  return googleFetch(`${SC}/urlInspection/index:inspect`, {
    method: "POST",
    body: JSON.stringify({ inspectionUrl: url, siteUrl, languageCode: "en" }),
  });
}

/** 搜索效果：按 query 维度取平均排名、展示、点击、CTR（官方口径，非实时精确排名） */
export async function searchAnalytics(args: {
  startDate: string;
  endDate: string;
  dimensions?: ("query" | "page" | "country" | "device")[];
  rowLimit?: number;
  dimensionFilterGroups?: unknown[];
  siteUrl?: string;
}) {
  const site = args.siteUrl || gscSiteUrl();
  return googleFetch(`${SC}/sites/${enc(site)}/searchAnalytics/query`, {
    method: "POST",
    body: JSON.stringify({
      startDate: args.startDate,
      endDate: args.endDate,
      dimensions: args.dimensions || ["query"],
      rowLimit: args.rowLimit || 200,
      type: "web",
      ...(args.dimensionFilterGroups ? { dimensionFilterGroups: args.dimensionFilterGroups } : {}),
    }),
  });
}

/** 站点地图清单 */
export async function listSitemaps(siteUrl = gscSiteUrl()) {
  return googleFetch(`${SC}/sites/${enc(siteUrl)}/sitemaps`);
}

/** 提交 / 重新提交站点地图（这是 Google 官方支持的批量收录入口） */
export async function submitSitemap(feedpath: string, siteUrl = gscSiteUrl()) {
  return googleFetch(`${SC}/sites/${enc(siteUrl)}/sitemaps/${enc(feedpath)}`, { method: "PUT" });
}

/**
 * Indexing API：Google 官方仅支持含 JobPosting / BroadcastEvent 结构化数据的页面。
 * 普通产品页/文章页提交会返回 403/400，此处如实透传错误，不做「已提交收录」的假承诺。
 */
export async function indexingPublish(url: string, type: "URL_UPDATED" | "URL_DELETED" = "URL_UPDATED") {
  return googleFetch(`${INDEXING}/urlNotifications:publish`, {
    method: "POST",
    body: JSON.stringify({ url, type }),
  });
}

/** 取 Indexing API 单条通知状态 */
export async function indexingMetadata(url: string) {
  return googleFetch(`${INDEXING}/urlNotifications/metadata?url=${enc(url)}`);
}
