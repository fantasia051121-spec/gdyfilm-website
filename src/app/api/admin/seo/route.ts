import { NextRequest, NextResponse } from "next/server";
import matter from "gray-matter";
import { adminOk, adminUnauthorized, gscNotConfigured } from "@/lib/admin-auth";
import { repoRead, repoList, repoWrite } from "@/lib/admin-repo";
import { loadSeoMeta, validateSeoMeta, resetSeoMetaCache, SEO_ROUTES } from "@/lib/seo-meta";
import {
  gscConfigured,
  gscSiteUrl,
  inspectUrl,
  searchAnalytics,
  submitSitemap,
  listSitemaps,
  indexingPublish,
} from "@/lib/gsc";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const SITE = "https://www.gdyfilm.com";
const LOCALES = ["zh", "en", "vi", "th", "id", "ms", "ar"];

const ok = (data: unknown) => NextResponse.json({ ok: true, ...(data as object) });
const bad = (msg: string, status = 400) => NextResponse.json({ ok: false, error: msg }, { status });

async function readConfig(name: string, fallback: unknown) {
  const r = await repoRead(`content/${name}`);
  if (!r.ok) return fallback;
  try {
    return JSON.parse(r.content || "null") ?? fallback;
  } catch {
    return fallback;
  }
}

function groupOf(path: string): string {
  if (/^\/(zh|en|vi|th|id|ms|ar)\/products\//.test(path)) return "products";
  if (/^\/(zh|en|vi|th|id|ms|ar)\/news\//.test(path)) return "news";
  if (/^\/(zh|en|vi|th|id|ms|ar)\/cases\//.test(path)) return "cases";
  if (/^\/(zh|en|vi|th|id|ms|ar)\/docs\//.test(path)) return "docs";
  if (/^\/(zh|en|vi|th|id|ms|ar)\/topics\//.test(path)) return "topics";
  if (/^\/(zh|en|vi|th|id|ms|ar)\/regions\//.test(path)) return "regions";
  if (/^\/(zh|en|vi|th|id|ms|ar)\/guides\//.test(path)) return "guides";
  return "core";
}

async function fetchSitemapUrls() {
  const res = await fetch(`${SITE}/sitemap.xml`, { cache: "no-store", signal: AbortSignal.timeout(25000) });
  if (!res.ok) throw new Error(`抓取 sitemap.xml 失败（${res.status}）`);
  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  return urls.map((url) => {
    const p = new URL(url).pathname;
    const locale = p.split("/")[1];
    return { url, path: p, locale: LOCALES.includes(locale) ? locale : "?", group: groupOf(p) };
  });
}

/* =============== GET =============== */
export async function GET(req: NextRequest) {
  if (!adminOk(req)) return adminUnauthorized();
  const action = new URL(req.url).searchParams.get("action") || "status";

  try {
    if (action === "status") {
      let sitemaps: any = null;
      if (gscConfigured()) {
        try { sitemaps = await listSitemaps(); }
        catch (e: any) { sitemaps = { ok: false, status: 0, data: { error: { message: e?.message || String(e) } } }; }
      }
      return ok({
        site: SITE,
        routes: SEO_ROUTES,
        locales: LOCALES,
        config: {
          adminPassword: Boolean(process.env.ADMIN_PASSWORD),
          github: Boolean(process.env.GITHUB_TOKEN && process.env.GITHUB_REPO),
          gsc: gscConfigured(),
          gscSiteUrl: gscSiteUrl(),
          gscReachable: gscConfigured() ? sitemaps?.ok === true : null,
          gscError: gscConfigured() && !sitemaps?.ok ? (sitemaps?.data as any)?.error?.message || `HTTP ${sitemaps?.status}` : null,
        },
        capabilities: [
          { name: "Meta / H1 / Alt 编辑", ready: true },
          { name: "技术文档与白皮书发布", ready: true },
          { name: "URL 管理（sitemap 全量清单）", ready: true },
          { name: "SEO 自检（线上 HTML 扫描）", ready: true },
          { name: "关键词分组方案", ready: true },
          { name: "GEO 关键词收录（135 词 / 12 主题页）", ready: true },
          { name: "区域 GEO 与统一 NAP（5 区域 / 区域站点地图）", ready: true },
          { name: "收录状态查看（GSC 网址检查）", ready: gscConfigured() },
          { name: "关键词排名跟踪（GSC 搜索效果）", ready: gscConfigured() },
          { name: "批量提交收录（站点地图 + 网址检查）", ready: gscConfigured() },
        ],
      });
    }

    if (action === "meta") return ok({ data: await readConfig("seo-meta.json", loadSeoMeta()) });
    if (action === "keywords") return ok({ data: await readConfig("seo-keywords.json", { groups: [] }) });

    if (action === "regions") {
      const [rg, kw] = await Promise.all([
        readConfig("geo-regions.json", null),
        readConfig("seo-keywords.json", { regionGroups: [] }),
      ]);
      return ok({ regions: rg, regionGroups: (kw as any)?.regionGroups || [], regionalSitemap: `${SITE}/sitemap-regions.xml`, site: SITE,
        note: "区域页面为服务覆盖说明，不虚构本地实体；NAP 统一读取公司数据文件。" });
    }

    if (action === "geo") {
      const [kw, tp] = await Promise.all([
        readConfig("geo-keywords.json", null),
        readConfig("geo-topics.json", null),
      ]);
      return ok({
        keywords: kw,
        topics: tp,
        site: SITE,
        note: "关键词全量收录与 12 个主题落地页的只读概览；排名不承诺，GSC position 为 28 天平均位次。",
      });
    }

    if (action === "urls") {
      const urls = await fetchSitemapUrls();
      const groups: Record<string, number> = {};
      for (const u of urls) groups[u.group] = (groups[u.group] || 0) + 1;
      return ok({ total: urls.length, groups, urls, sitemapUrl: `${SITE}/sitemap.xml` });
    }

    if (action === "docs") {
      const list = await repoList("content/docs");
      if (!list.ok) return bad(`读取文档目录失败：${list.error}`);
      const docs = await Promise.all(
        list.files.filter((f) => f.name.endsWith(".md") && !f.name.startsWith("_")).map(async (f) => {
          const r = await repoRead(f.path);
          if (!r.ok) return { slug: f.name.replace(/\.md$/, ""), error: r.error };
          const d = matter(r.content || "").data as any;
          return {
            slug: String(d.slug || f.name.replace(/\.md$/, "")),
            date: String(d.date || ""),
            type: String(d.type || "guide"),
            cover: String(d.cover || ""),
            title: d.title || {},
            excerpt: d.excerpt || {},
            body: d.body || {},
          };
        })
      );
      return ok({ docs: docs.sort((a: any, b: any) => String(b.date).localeCompare(String(a.date))) });
    }

    if (action === "rankings") {
      if (!gscConfigured()) return gscNotConfigured({ rows: [], groups: [] });
      const end = new Date();
      const start = new Date(end.getTime() - 28 * 86400000);
      const fmt = (d: Date) => d.toISOString().slice(0, 10);
      const r = await searchAnalytics({ startDate: fmt(start), endDate: fmt(end), dimensions: ["query"], rowLimit: 250 });
      if (!r.ok) return bad(`GSC 搜索效果查询失败（${r.status}）：${(r.data as any)?.error?.message || ""}`, 502);
      const kw = (await readConfig("seo-keywords.json", { groups: [] })) as any;
      const groups = kw.groups || [];
      const rows = ((r.data as any).rows || []).map((x: any) => {
        const q = String(x.keys?.[0] || "").toLowerCase();
        const g = groups.find((gr: any) => (gr.terms || []).some((t: string) => q.includes(t.toLowerCase()) || t.toLowerCase().includes(q)));
        return {
          query: x.keys?.[0] || "",
          clicks: x.clicks || 0,
          impressions: x.impressions || 0,
          ctr: x.ctr || 0,
          position: x.position || 0,
          group: g ? g.id : "-",
          groupName: g ? g.name : "未分组",
        };
      });
      const byGroup = groups.map((g: any) => {
        const rs = rows.filter((x: any) => x.group === g.id);
        return {
          id: g.id,
          name: g.name,
          priority: g.priority,
          landing: g.landing,
          terms: g.terms,
          queries: rs.length,
          clicks: rs.reduce((a: number, x: any) => a + x.clicks, 0),
          impressions: rs.reduce((a: number, x: any) => a + x.impressions, 0),
          avgPosition: rs.length ? +(rs.reduce((a: number, x: any) => a + x.position, 0) / rs.length).toFixed(1) : null,
          top10: rs.filter((x: any) => x.position <= 10).length,
        };
      });
      return ok({ configured: true, startDate: fmt(start), endDate: fmt(end), rows, groups: byGroup, note: "数据来自 GSC 搜索效果报告，position 为 28 天平均排名（官方口径），非实时精确名次。" });
    }

    return bad(`未知 action: ${action}`);
  } catch (e: any) {
    return bad(e?.message || String(e), 500);
  }
}

/* =============== PUT：保存 SEO 元数据 =============== */
export async function PUT(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return bad("请求体无效");
  if (!adminOk(req, body.password)) return adminUnauthorized();
  if (body.action !== "meta") return bad("未知 action");
  const err = validateSeoMeta(body.data);
  if (err) return bad("SEO 元数据校验失败：" + err);
  const data = { ...body.data, version: 1, updatedAt: new Date().toISOString().slice(0, 10) };
  const r = await repoWrite("content/seo-meta.json", JSON.stringify(data, null, 2) + "\n", "seo: update meta / h1 / alt via admin");
  if (!r.ok) return bad(r.error || "提交 GitHub 失败", 500);
  resetSeoMetaCache(data);
  return ok({ mode: "github", commitUrl: r.commitUrl, note: "已提交 GitHub，Vercel 重建后 Meta / H1 / Alt 生效（约 1–2 分钟）。" });
}

/* =============== POST：文档 / 收录 / 自检 / 排名 =============== */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return bad("请求体无效");
  if (!adminOk(req, body.password)) return adminUnauthorized();
  const action = body.action as string;

  try {
    /* --- 保存技术文档 --- */
    if (action === "docs") {
      const doc = body.doc || {};
      const slug = String(doc.slug || "").trim();
      if (!/^[a-z0-9][a-z0-9-]{2,80}$/.test(slug)) return bad("slug 只允许小写字母、数字与连字符，长度 3–81。");
      const allowed = ["guide", "solution", "case", "whitepaper"];
      if (!allowed.includes(doc.type)) return bad("type 必须是 guide / solution / case / whitepaper。");
      // 日期必须由编辑显式填写，绝不用服务器时间自动补 —— 避免与用户侧时钟不一致造成「时间提前」争议
      if (!/^\d{4}-\d{2}-\d{2}$/.test(doc.date || ""))
        return bad("date 必须显式填写且格式为 YYYY-MM-DD（请使用执行当天日期，不得提前）。");
      const date = doc.date;
      const title = doc.title || {}, excerpt = doc.excerpt || {}, bodyMap = doc.body || {};
      for (const loc of LOCALES) {
        if (!String(title[loc] || "").trim()) return bad(`缺少 ${loc} 的 title`);
        if (!String(excerpt[loc] || "").trim()) return bad(`缺少 ${loc} 的 excerpt`);
        if (!Array.isArray(bodyMap[loc]) || bodyMap[loc].filter((x: any) => String(x || "").trim()).length < 3)
          return bad(`${loc} 的正文至少需要 3 个非空段落`);
      }
      const fm: any = { slug, date, type: doc.type, title: {}, excerpt: {}, body: {} };
      if (doc.cover) fm.cover = doc.cover;
      for (const loc of LOCALES) {
        fm.title[loc] = String(title[loc]).trim();
        fm.excerpt[loc] = String(excerpt[loc]).trim();
        fm.body[loc] = bodyMap[loc].map((x: any) => String(x).trim()).filter(Boolean);
      }
      // frontmatter 用 JSON flow 风格（YAML 1.2 兼容），与种子文档一致，避免 CJS 默认导出问题
      const md = `---\n${JSON.stringify(fm)}---\n`;
      const r = await repoWrite(`content/docs/${slug}.md`, md, `docs: ${doc.type} ${slug} via admin`);
      if (!r.ok) return bad(r.error || "提交 GitHub 失败", 500);
      return ok({ mode: "github", commitUrl: r.commitUrl, note: "技术文档已提交，Vercel 重建后进入 /{locale}/docs 与 sitemap。" });
    }

    /* --- 批量查收录状态（GSC 网址检查） --- */
    if (action === "inspect") {
      if (!gscConfigured()) return gscNotConfigured({ results: [] });
      const urls: string[] = (body.urls || []).slice(0, 10);
      if (!urls.length) return bad("请至少选择一个 URL（单次最多 10 条）。");
      const results = [];
      for (const url of urls) {
        const r = await inspectUrl(url);
        const i = (r.data as any)?.inspectionResult;
        const idx = i?.indexStatusResult || {};
        results.push({
          url,
          ok: r.ok,
          verdict: idx.verdict || (r.ok ? "UNKNOWN" : "API_ERROR"),
          coverageState: idx.coverageState || "",
          indexingState: idx.indexingState || "",
          pageFetchState: idx.pageFetchState || "",
          robotsTxtState: idx.robotsTxtState || "",
          lastCrawlTime: idx.lastCrawlTime || "",
          googleCanonical: idx.googleCanonical || "",
          userCanonical: idx.userCanonical || "",
          error: r.ok ? "" : (r.data as any)?.error?.message || `HTTP ${r.status}`,
        });
      }
      return ok({ configured: true, results, note: "verdict=PASS 表示该网址已在 Google 索引中；数据来自 GSC 网址检查 API，索引更新存在延迟。" });
    }

    /* --- 批量提交收录 --- */
    if (action === "indexing") {
      const urls: string[] = (body.urls || []).slice(0, 200);
      const mode = body.mode || "sitemap";
      if (mode === "sitemap") {
        if (!gscConfigured()) {
          return ok({
            configured: false,
            mode: "sitemap",
            urls,
            sitemapUrl: `${SITE}/sitemap.xml`,
            gscSitemapUrl: `https://search.google.com/search-console/sitemaps?resource_id=${encodeURIComponent(gscSiteUrl())}`,
            note: "未配置 GSC_CREDENTIALS，无法用 API 自动重新提交站点地图。可直接打开上方 GSC 站点地图页手动提交；下方 URL 清单可复制到「网址检查」逐条请求编入索引。Google 已取消通用 sitemap ping，站点地图提交是官方支持的批量入口。",
          });
        }
        const r = await submitSitemap(`${SITE}/sitemap.xml`);
        return ok({
          configured: true,
          mode: "sitemap",
          submitted: r.ok,
          status: r.status,
          error: r.ok ? "" : (r.data as any)?.error?.message || "",
          urlCount: (await fetchSitemapUrls()).length,
          note: r.ok
            ? "已通过 GSC API 重新提交 sitemap.xml（批量收录入口）。新页面收录仍需抓取时间，可在「收录状态」页复核。"
            : "站点地图提交失败，详情见 error。",
        });
      }
      if (mode === "indexing-api") {
        if (!gscConfigured()) return gscNotConfigured({ results: [] });
        const results = [];
        for (const url of urls.slice(0, 20)) {
          const r = await indexingPublish(url, "URL_UPDATED");
          results.push({ url, ok: r.ok, status: r.status, error: r.ok ? "" : (r.data as any)?.error?.message || "" });
        }
        return ok({
          configured: true,
          mode: "indexing-api",
          results,
          note: "Google Indexing API 官方仅支持含 JobPosting / BroadcastEvent 结构化数据的页面；产品页、技术文档等普通页面通常返回 403，属预期限制。批量收录请用「站点地图提交」，单页补充用 GSC「网址检查 → 请求编入索引」。",
        });
      }
      return bad("未知 mode");
    }

    /* --- SEO 自检 --- */
    if (action === "audit") {
      const defaults = [
        `${SITE}/en`, `${SITE}/en/products`, `${SITE}/en/quality`,
        `${SITE}/en/selector`, `${SITE}/en/docs`, `${SITE}/en/news`,
        `${SITE}/en/free-sample`, `${SITE}/en/guides/glossary`,
        `${SITE}/zh`, `${SITE}/vi`,
      ];
      const urls: string[] = (body.urls || defaults).slice(0, 15);
      const results = [];
      for (const url of urls) {
        const item: any = { url, issues: [] as string[], checks: {} as Record<string, boolean | number> };
        try {
          const res = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(20000) });
          item.status = res.status;
          const html = await res.text();
          const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "";
          const desc = (html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i) || [])[1] || "";
          const canonical = (html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i) || [])[1] || "";
          const hreflangs = (html.match(/hreflang=/gi) || []).length;
          const h1s = (html.match(/<h1[\s>]/gi) || []).length;
          const imgs = (html.match(/<img[\s>]/gi) || []).length;
          const imgsNoAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/gi) || []).length;
          const jsonld = (html.match(/application\/ld\+json/gi) || []).length;
          const internalLinks = (html.match(/href=["']\/(zh|en|vi|th|id|ms|ar)\//g) || []).length;
          const robotsMeta = /<meta[^>]+name=["']robots["'][^>]*>/i.test(html);
          item.checks = {
            http200: res.status === 200,
            title: title.trim().length >= 10 && title.length <= 120,
            titleLength: title.trim().length,
            description: desc.trim().length >= 50 && desc.length <= 320,
            descriptionLength: desc.trim().length,
            canonicalWww: canonical.startsWith(SITE),
            hreflang7: hreflangs >= 7,
            hreflangCount: hreflangs,
            singleH1: h1s === 1,
            h1Count: h1s,
            imagesNoAlt: imgsNoAlt,
            imageCount: imgs,
            jsonLd: jsonld > 0,
            jsonLdCount: jsonld,
            internalLinks,
            noNoindex: !/noindex/i.test(html.match(/<meta[^>]+name=["']robots["'][^>]*>/i)?.[0] || ""),
          };
          if (res.status !== 200) item.issues.push(`HTTP ${res.status}`);
          if (!item.checks.title) item.issues.push(`title 缺失或长度不当（${title.trim().length}）`);
          if (!item.checks.description) item.issues.push(`description 缺失或长度不当（${desc.trim().length}）`);
          if (!item.checks.canonicalWww) item.issues.push(`canonical 未指向 www（${canonical || "缺失"}）`);
          if (!item.checks.hreflang7) item.issues.push(`hreflang 仅 ${hreflangs} 条，应为 7 + x-default`);
          if (!item.checks.singleH1) item.issues.push(`h1 数量为 ${h1s}，应恰好 1 个`);
          if (imgsNoAlt > 0) item.issues.push(`${imgsNoAlt}/${imgs} 张图片缺 alt`);
          if (jsonld === 0) item.issues.push("缺少 JSON-LD 结构化数据");
          if (internalLinks < 3) item.issues.push(`站内链接过少（${internalLinks}）`);
          if (!item.checks.noNoindex) item.issues.push("robots meta 含 noindex");
          item.title = title.trim();
          item.description = desc.trim();
          item.canonical = canonical;
        } catch (e: any) {
          item.status = 0;
          item.issues.push(`抓取失败：${e?.message || e}`);
        }
        const weights = ["http200", "title", "description", "canonicalWww", "hreflang7", "singleH1", "jsonLd", "noNoindex"];
        item.score = Math.round((weights.filter((w) => item.checks[w]).length / weights.length) * 100);
        results.push(item);
      }
      return ok({
        results,
        avgScore: Math.round(results.reduce((a: number, x: any) => a + x.score, 0) / results.length),
        issueCount: results.reduce((a: number, x: any) => a + x.issues.length, 0),
        note: "直接扫描线上 HTML，检查 title/description/canonical/hreflang/h1/alt/JSON-LD/内链/noindex；这是站内可控项自检，不代表 Google 实际排名。",
      });
    }

    return bad(`未知 action: ${action}`);
  } catch (e: any) {
    return bad(e?.message || String(e), 500);
  }
}
