"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale } from "next-intl";

type Tab = "overview" | "meta" | "docs" | "urls" | "rankings" | "audit";
type Status = { kind: "idle" | "loading" | "ok" | "error"; msg: string; link?: string };

const LOCALES = [
  { k: "en", label: "English" }, { k: "zh", label: "中文" }, { k: "vi", label: "Tiếng Việt" },
  { k: "th", label: "ไทย" }, { k: "id", label: "Indonesia" }, { k: "ms", label: "Melayu" }, { k: "ar", label: "العربية" },
];
const DOC_TYPES = [
  { k: "guide", label: "技术指南 / Guide" }, { k: "solution", label: "应用方案 / Solution" },
  { k: "case", label: "案例研究 / Case" }, { k: "whitepaper", label: "技术白皮书 / Whitepaper" },
];
const inputCls = "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100";
const btn = "rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50";
const ghost = "rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-blue-300 hover:text-blue-600";

function Banner({ s }: { s: Status }) {
  if (s.kind === "idle") return null;
  const cls = s.kind === "error" ? "bg-rose-50 text-rose-700" : s.kind === "ok" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600";
  return <div className={`mt-3 rounded-xl px-4 py-3 text-sm ${cls}`}>{s.msg}{s.link && <a href={s.link} target="_blank" rel="noreferrer" className="ms-2 underline">查看提交 ↗</a>}</div>;
}

function useApi(pw: string) {
  return useCallback(async (action: string, opts: { method?: "GET" | "PUT" | "POST"; body?: Record<string, unknown> } = {}) => {
    const method = opts.method || "GET";
    const res = await fetch(method === "GET" ? `/api/admin/seo?action=${action}` : "/api/admin/seo", {
      method,
      headers: { "Content-Type": "application/json", "x-admin-password": pw },
      body: opts.body || method !== "GET" ? JSON.stringify({ password: pw, action, ...(opts.body || {}) }) : undefined,
    });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(d?.error || `HTTP ${res.status}`);
    return d;
  }, [pw]);
}

/* ---------------- 概览 ---------------- */
function Overview({ api, pw }: { api: ReturnType<typeof useApi>; pw: string }) {
  const [d, setD] = useState<any>(null);
  const [s, setS] = useState<Status>({ kind: "idle", msg: "" });
  useEffect(() => {
    if (!pw) return;
    setS({ kind: "loading", msg: "读取配置状态…" });
    api("status").then((x) => { setD(x); setS({ kind: "idle", msg: "" }); }).catch((e) => setS({ kind: "error", msg: e.message }));
  }, [api, pw]);
  if (!pw) return <p className="text-sm text-slate-500">请先在顶部输入后台密码。</p>;
  return (
    <div className="space-y-5">
      <Banner s={s} />
      {d && (
        <>
          <div className="grid gap-3 sm:grid-cols-4">
            {[
              ["站点", "www.gdyfilm.com"], ["语种", `${d.locales.length} 种`],
              ["可编辑 Meta 路由", `${d.routes.length} 条`], ["GSC 接入", d.config.gsc ? (d.config.gscReachable ? "已连通" : "凭据异常") : "未配置"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="text-xs text-slate-500">{k}</div><div className="mt-1 text-sm font-semibold text-slate-800">{v}</div>
              </div>
            ))}
          </div>
          <section>
            <h3 className="mb-2 text-sm font-semibold text-slate-700">能力就绪状态</h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {d.capabilities.map((c: any) => (
                <div key={c.name} className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  <span className="text-slate-700">{c.name}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${c.ready ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                    {c.ready ? "可用" : "需 GSC 凭据"}
                  </span>
                </div>
              ))}
            </div>
          </section>
          {d.config.gsc && !d.config.gscReachable && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
              GSC 凭据已配置但无法访问：{d.config.gscError || "未知错误"}。请确认服务账号邮箱已加入 GSC 属性用户，且 GSC_SITE_URL 与属性类型一致（网址前缀 https://www.gdyfilm.com/ 或网域 sc-domain:gdyfilm.com）。
            </div>
          )}
          <section>
            <h3 className="mb-2 text-sm font-semibold text-slate-700">技术权威站三层结构</h3>
            <div className="space-y-2 text-xs leading-relaxed text-slate-600">
              <div className="rounded-lg bg-slate-50 p-3"><strong>L1 参数层</strong> · 72 个型号独立页 /products/[code]（Product JSON-LD）+ /selector 选型器 + /quality 测试协议 → 回答「规格是什么」</div>
              <div className="rounded-lg bg-slate-50 p-3"><strong>L2 文档层</strong> · /docs 技术文档、方案、案例、白皮书（TechArticle JSON-LD）+ /guides 指南 → 回答「怎么选、怎么测」</div>
              <div className="rounded-lg bg-slate-50 p-3"><strong>L3 更新层</strong> · /news 每日 7 语种技术文章（Article JSON-LD）+ sitemap 全量提交 → 维持抓取频率与主题覆盖</div>
            </div>
          </section>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
            <strong>接入 GSC 凭据：</strong>在 Vercel 环境变量加 <code className="rounded bg-white px-1">GSC_CREDENTIALS</code>（服务账号完整 JSON，private_key 保留换行转义）与 <code className="rounded bg-white px-1">GSC_SITE_URL</code>，并在 GSC 把服务账号邮箱加为属性用户。配置后「收录状态、关键词排名、站点地图批量提交」自动启用。
          </div>
        </>
      )}
    </div>
  );
}

/* ---------------- Meta / H1 / Alt ---------------- */
function MetaEditor({ api, pw }: { api: ReturnType<typeof useApi>; pw: string }) {
  const [data, setData] = useState<any>(null);
  const [routes, setRoutes] = useState<any[]>([]);
  const [route, setRoute] = useState("/");
  const [loc, setLoc] = useState("en");
  const [s, setS] = useState<Status>({ kind: "idle", msg: "" });
  const [altSrc, setAltSrc] = useState("");

  useEffect(() => {
    if (!pw) return;
    Promise.all([api("meta"), api("status")])
      .then(([m, st]) => { setData(m.data); setRoutes(st.routes); })
      .catch((e) => setS({ kind: "error", msg: e.message }));
  }, [api, pw]);

  const cur = data?.routes?.[route]?.[loc] || {};
  const setField = (k: string, v: unknown) =>
    setData((d: any) => {
      const n = JSON.parse(JSON.stringify(d));
      n.routes[route] = n.routes[route] || {};
      n.routes[route][loc] = { ...(n.routes[route][loc] || {}), [k]: v };
      return n;
    });
  const setAlt = (src: string, v: string) =>
    setData((d: any) => {
      const n = JSON.parse(JSON.stringify(d));
      n.alt[src] = { ...(n.alt[src] || {}), [loc]: v };
      return n;
    });

  async function save() {
    setS({ kind: "loading", msg: "校验并提交 GitHub…" });
    try {
      const r = await api("meta", { method: "PUT", body: { data } });
      setS({ kind: "ok", msg: r.note || "已保存", link: r.commitUrl });
    } catch (e: any) { setS({ kind: "error", msg: e.message }); }
  }
  if (!pw) return <p className="text-sm text-slate-500">请先输入后台密码。</p>;
  if (!data) return <p className="text-sm text-slate-500">加载中…</p>;

  const altEntries = Object.entries(data.alt || {}) as [string, Record<string, string>][];
  const coverage = routes.filter((r: any) => data.routes?.[r.key]?.en?.title).length;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs leading-relaxed text-blue-800">
        修改后提交到 <code>content/seo-meta.json</code>，Vercel 重建生效。已接入的页面：首页、layout 默认元数据、产品详情页（title/description/H1/封面 Alt）、/docs（title/description/H1）。其它栏目页仍读取 <code>src/messages/*.json</code> 的对应命名空间，可在「首页文案」页维护。
        <div className="mt-1">已配置 en 的路由：<strong>{coverage}/{routes.length}</strong>；缺语种时自动回落英文。</div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {routes.map((r: any) => (
          <button key={r.key} onClick={() => setRoute(r.key)} className={route === r.key ? "rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-medium text-white" : ghost}>
            {r.label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {LOCALES.map((l) => (
          <button key={l.k} onClick={() => setLoc(l.k)} className={loc === l.k ? "rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-medium text-white" : ghost}>{l.label}</button>
        ))}
      </div>
      <div className="text-xs text-slate-500">当前：<code className="rounded bg-slate-100 px-1">{route}</code> / {loc}</div>

      <div className="space-y-3">
        <div><label className="mb-1 block text-xs font-medium text-slate-600">Meta Title（建议 30–65 字符，最长 120）</label>
          <input className={inputCls} value={cur.title || ""} onChange={(e) => setField("title", e.target.value)} placeholder="留空则沿用原有页面标题" />
          <div className="mt-1 text-right text-[11px] text-slate-400">{(cur.title || "").length} 字符</div></div>
        <div><label className="mb-1 block text-xs font-medium text-slate-600">Meta Description（建议 120–160 字符，最长 320）</label>
          <textarea className={inputCls} rows={3} value={cur.description || ""} onChange={(e) => setField("description", e.target.value)} />
          <div className="mt-1 text-right text-[11px] text-slate-400">{(cur.description || "").length} 字符</div></div>
        <div><label className="mb-1 block text-xs font-medium text-slate-600">H1（已接入页面生效）</label>
          <input className={inputCls} value={cur.h1 || ""} onChange={(e) => setField("h1", e.target.value)} /></div>
        <div><label className="mb-1 block text-xs font-medium text-slate-600">关键词（逗号分隔，写入 meta keywords；仅作内部分组参考）</label>
          <input className={inputCls} value={(cur.keywords || []).join(", ")} onChange={(e) => setField("keywords", e.target.value.split(",").map((x) => x.trim()).filter(Boolean))} /></div>
      </div>

      <div className="rounded-xl border border-slate-200 p-3">
        <h3 className="text-sm font-semibold text-slate-700">图片 Alt 文本</h3>
        <p className="mt-1 text-xs text-slate-500">按图片路径配置，已接入产品详情页大图与 openGraph 图片；未配置时回落到型号名。</p>
        <div className="mt-3 space-y-2">
          {altEntries.map(([src, m]) => (
            <div key={src} className="flex flex-wrap items-center gap-2">
              <code className="min-w-[180px] flex-1 rounded bg-slate-50 px-2 py-1 text-[11px] text-slate-600">{src}</code>
              <input className={inputCls + " flex-1"} value={m[loc] || ""} onChange={(e) => setAlt(src, e.target.value)} placeholder={`${loc} 的 alt（留空回落 en）`} />
              <button className="text-xs text-rose-500 hover:underline" onClick={() => setData((d: any) => { const n = JSON.parse(JSON.stringify(d)); delete n.alt[src]; return n; })}>删除</button>
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <input className={inputCls} value={altSrc} onChange={(e) => setAltSrc(e.target.value)} placeholder="新增图片路径，如 /images/products/gdy-007.jpg" />
          <button className={ghost} onClick={() => { if (altSrc.startsWith("/")) { setAlt(altSrc, ""); setAltSrc(""); } }}>+ 添加</button>
        </div>
      </div>

      <button className={btn} onClick={save} disabled={s.kind === "loading"}>保存 SEO 元数据</button>
      <Banner s={s} />
    </div>
  );
}

/* ---------------- 技术文档 ---------------- */
const emptyDoc = () => ({ slug: "", date: "", type: "guide", cover: "", title: {}, excerpt: {}, body: {} });

function DocsEditor({ api, pw }: { api: ReturnType<typeof useApi>; pw: string }) {
  const [list, setList] = useState<any[]>([]);
  const [doc, setDoc] = useState<any>(emptyDoc());
  const [editing, setEditing] = useState(false);
  const [s, setS] = useState<Status>({ kind: "idle", msg: "" });
  const load = useCallback(() => api("docs").then((r) => setList(r.docs || [])).catch((e) => setS({ kind: "error", msg: e.message })), [api]);
  useEffect(() => { if (pw) load(); }, [pw, load]);

  const set = (k: string, v: unknown) => setDoc((d: any) => ({ ...d, [k]: v }));
  const setLoc = (f: string, loc: string, v: unknown) => setDoc((d: any) => ({ ...d, [f]: { ...(d[f] || {}), [loc]: v } }));

  async function save() {
    setS({ kind: "loading", msg: "校验 7 语种并提交 GitHub…" });
    try {
      const r = await api("docs", { method: "POST", body: { doc } });
      setS({ kind: "ok", msg: r.note || "已发布", link: r.commitUrl });
      setDoc(emptyDoc()); setEditing(false); load();
    } catch (e: any) { setS({ kind: "error", msg: e.message }); }
  }
  if (!pw) return <p className="text-sm text-slate-500">请先输入后台密码。</p>;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-blue-100 bg-blue-50 p-3 text-xs leading-relaxed text-blue-800">
        发布到 <code>content/docs/</code>，自动进入 7 语种 <code>/{`{locale}`}/docs</code> 与 sitemap，使用 TechArticle 结构化数据。要求 7 语种 title / excerpt 齐全、每语种正文 ≥3 段；正文支持 <code>**加粗**</code>、<code>[内链](/selector)</code>、<code>![图注](/images/x.jpg)</code>。
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-700">已发布文档（{list.length}）</span>
        <button className={ghost} onClick={() => { setDoc(emptyDoc()); setEditing(true); }}>+ 新建文档</button>
      </div>
      <div className="space-y-2">
        {list.map((x) => (
          <div key={x.slug} className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
            <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">{x.type}</span>
            <span className="flex-1 text-sm text-slate-700">{x.title?.en || x.slug}</span>
            <span className="text-xs text-slate-400">{x.date}</span>
            <button className="text-xs text-blue-600 hover:underline" onClick={() => { setDoc({ ...x, body: x.body || {} }); setEditing(true); }}>编辑</button>
          </div>
        ))}
        {!list.length && <p className="text-xs text-slate-400">暂无文档</p>}
      </div>

      {editing && (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <h3 className="text-sm font-semibold text-slate-700">{doc.slug ? "编辑文档" : "新建文档"}</h3>
          <div className="grid gap-2 sm:grid-cols-2">
            <input className={inputCls} placeholder="slug，如 peel-force-test-conditions" value={doc.slug} onChange={(e) => set("slug", e.target.value)} />
            <input className={inputCls} placeholder="日期 YYYY-MM-DD（必填，填执行当天）" value={doc.date} onChange={(e) => set("date", e.target.value)} />
            <select className={inputCls} value={doc.type} onChange={(e) => set("type", e.target.value)}>
              {DOC_TYPES.map((t) => <option key={t.k} value={t.k}>{t.label}</option>)}
            </select>
            <input className={inputCls} placeholder="封面图路径（可留空）" value={doc.cover} onChange={(e) => set("cover", e.target.value)} />
          </div>
          {LOCALES.map((l) => (
            <details key={l.k} className="rounded-lg border border-slate-200 bg-white p-3">
              <summary className="cursor-pointer text-xs font-semibold text-slate-700">{l.label}（{l.k}）</summary>
              <div className="mt-3 space-y-2">
                <input className={inputCls} placeholder="标题" value={doc.title?.[l.k] || ""} onChange={(e) => setLoc("title", l.k, e.target.value)} />
                <textarea className={inputCls} rows={2} placeholder="摘要 / excerpt" value={doc.excerpt?.[l.k] || ""} onChange={(e) => setLoc("excerpt", l.k, e.target.value)} />
                <textarea className={inputCls + " font-mono text-xs"} rows={6} placeholder="正文，每行一段（≥3 段）" value={(doc.body?.[l.k] || []).join("\n")} onChange={(e) => setLoc("body", l.k, e.target.value.split("\n"))} />
                <div className="text-right text-[11px] text-slate-400">{(doc.body?.[l.k] || []).filter((x: string) => x.trim()).length} 段</div>
              </div>
            </details>
          ))}
          <div className="flex gap-2">
            <button className={btn} onClick={save} disabled={s.kind === "loading"}>发布 / 保存文档</button>
            <button className={ghost} onClick={() => setEditing(false)}>取消</button>
          </div>
        </div>
      )}
      <Banner s={s} />
    </div>
  );
}

/* ---------------- URL 与收录 ---------------- */
function UrlManager({ api, pw }: { api: ReturnType<typeof useApi>; pw: string }) {
  const [d, setD] = useState<any>(null);
  const [group, setGroup] = useState("all");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string[]>([]);
  const [inspect, setInspect] = useState<any[]>([]);
  const [s, setS] = useState<Status>({ kind: "idle", msg: "" });
  const [busy, setBusy] = useState("");
  const load = useCallback(() => api("urls").then(setD).catch((e) => setS({ kind: "error", msg: e.message })), [api]);
  useEffect(() => { if (pw) load(); }, [pw, load]);

  const filtered = (d?.urls || []).filter((u: any) => (group === "all" || u.group === group) && u.url.includes(q)).slice(0, 120);
  const toggle = (u: string) => setSel((x) => x.includes(u) ? x.filter((y) => y !== u) : [...x, u].slice(0, 10));

  async function run(action: string, body: any, label: string) {
    setBusy(label); setS({ kind: "loading", msg: `${label}…` });
    try {
      const r = await api(action, { method: "POST", body });
      if (action === "inspect") setInspect(r.results || []);
      setS({ kind: "ok", msg: r.note || `${label}完成` });
      if (r.mode === "sitemap") setD((x: any) => ({ ...x, sitemapResult: r }));
    } catch (e: any) { setS({ kind: "error", msg: e.message }); }
    setBusy("");
  }
  if (!pw) return <p className="text-sm text-slate-500">请先输入后台密码。</p>;
  const gsc = `https://search.google.com/search-console/url-inspection?resource_id=${encodeURIComponent("https://www.gdyfilm.com/")}`;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
        <strong>关于「批量提交收录」的官方限制：</strong>Google 已取消通用 sitemap ping；Indexing API 仅支持含 <code>JobPosting</code> / <code>BroadcastEvent</code> 结构化数据的页面，普通产品页与文档页会被拒。可靠路径是<strong>重新提交 sitemap.xml（批量）</strong> + 对重点单页用 GSC「网址检查 → 请求编入索引」。后台如实反馈每次调用结果，不承诺「一键收录」。
      </div>
      {d && (
        <>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
            <span>sitemap 共 <strong>{d.total}</strong> 条 URL</span>
            {Object.entries(d.groups || {}).map(([k, v]: any) => <span key={k} className="rounded bg-slate-100 px-2 py-0.5">{k}: {v}</span>)}
            <button className={ghost} onClick={load}>刷新</button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button onClick={() => setGroup("all")} className={group === "all" ? "rounded-lg bg-blue-600 px-2.5 py-1 text-xs text-white" : ghost}>全部</button>
            {Object.keys(d.groups || {}).map((k) => <button key={k} onClick={() => setGroup(k)} className={group === k ? "rounded-lg bg-blue-600 px-2.5 py-1 text-xs text-white" : ghost}>{k}</button>)}
          </div>
          <input className={inputCls} value={q} onChange={(e) => setQ(e.target.value)} placeholder="按 URL 过滤，如 /en/products/GDY-007" />
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500">已选 {sel.length}/10（收录状态单次最多 10 条）</span>
            <button className={ghost} disabled={!sel.length || !!busy} onClick={() => run("inspect", { urls: sel }, "查询收录状态")}>查询收录状态</button>
            <button className={ghost} disabled={!!busy} onClick={() => run("indexing", { mode: "sitemap" }, "重新提交 sitemap")}>批量提交（站点地图）</button>
            <button className={ghost} disabled={!sel.length || !!busy} onClick={() => run("indexing", { urls: sel, mode: "indexing-api" }, "尝试 Indexing API")}>尝试 Indexing API</button>
            <a href={gsc} target="_blank" rel="noreferrer" className={ghost}>打开 GSC 网址检查 ↗</a>
          </div>
          {d.sitemapResult && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600">
              站点地图提交：{d.sitemapResult.configured ? (d.sitemapResult.submitted ? "成功" : `失败 ${d.sitemapResult.error}`) : "未配置 GSC 凭据，请手动提交"}
              {d.sitemapResult.gscSitemapUrl && <a href={d.sitemapResult.gscSitemapUrl} target="_blank" rel="noreferrer" className="ms-2 text-blue-600 underline">GSC 站点地图页 ↗</a>}
            </div>
          )}
          {inspect.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs"><thead className="bg-slate-50 text-slate-600"><tr>
                <th className="p-2">URL</th><th className="p-2">判定</th><th className="p-2">覆盖状态</th><th className="p-2">上次抓取</th><th className="p-2">Google canonical</th>
              </tr></thead><tbody>
                {inspect.map((r: any) => <tr key={r.url} className="border-t border-slate-100">
                  <td className="max-w-[260px] truncate p-2 font-mono">{r.url}</td>
                  <td className="p-2"><span className={`rounded px-1.5 py-0.5 ${r.verdict === "PASS" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{r.verdict}</span></td>
                  <td className="p-2">{r.coverageState || r.error || "—"}</td><td className="p-2">{r.lastCrawlTime ? r.lastCrawlTime.slice(0, 10) : "—"}</td>
                  <td className="max-w-[180px] truncate p-2 font-mono">{r.googleCanonical || "—"}</td>
                </tr>)}
              </tbody></table>
            </div>
          )}
          <div className="max-h-80 overflow-y-auto rounded-xl border border-slate-200">
            {filtered.map((u: any) => (
              <label key={u.url} className="flex cursor-pointer items-center gap-2 border-b border-slate-100 px-3 py-1.5 text-xs last:border-0 hover:bg-slate-50">
                <input type="checkbox" checked={sel.includes(u.url)} onChange={() => toggle(u.url)} />
                <span className="rounded bg-slate-100 px-1.5 text-[10px] text-slate-500">{u.group}</span>
                <span className="flex-1 truncate font-mono text-slate-700">{u.url}</span>
                <a href={u.url} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">↗</a>
              </label>
            ))}
            {!filtered.length && <p className="p-3 text-xs text-slate-400">无匹配 URL</p>}
          </div>
          <p className="text-xs text-slate-400">列表最多显示前 120 条；可用上方过滤框定位具体 URL。</p>
        </>
      )}
      <Banner s={s} />
    </div>
  );
}

/* ---------------- 关键词排名 ---------------- */
function Rankings({ api, pw }: { api: ReturnType<typeof useApi>; pw: string }) {
  const [d, setD] = useState<any>(null);
  const [kw, setKw] = useState<any>(null);
  const [geo, setGeo] = useState<any>(null);
  const [s, setS] = useState<Status>({ kind: "idle", msg: "" });
  useEffect(() => {
    if (!pw) return;
    setS({ kind: "loading", msg: "读取关键词分组与 GSC 数据…" });
    Promise.all([api("keywords"), api("rankings"), api("geo")]).then(([k, r, g]) => { setKw(k.data); setD(r); setGeo(g); setS({ kind: "idle", msg: "" }); }).catch((e) => setS({ kind: "error", msg: e.message }));
  }, [api, pw]);
  if (!pw) return <p className="text-sm text-slate-500">请先输入后台密码。</p>;
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
        position 来自 GSC 搜索效果报告的 <strong>28 天平均排名</strong>（官方口径，非实时精确名次），受地域、设备、个性化与搜索波动影响。「进入前 10」作为阶段性努力目标，不作绝对保证。
      </div>
      {geo?.keywords?.stats && (
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs leading-relaxed text-blue-800">
          <strong>GEO 关键词收录：</strong>原始 {geo.keywords.stats.rawTokens} 个标签 → 去重 {geo.keywords.stats.unique} 个唯一词（重复 {geo.keywords.stats.duplicates} 个），分 {geo.topics?.topics?.length || 0} 组；
          语种分布 EN {geo.keywords.stats.byLang?.en || 0} / TH {geo.keywords.stats.byLang?.th || 0} / VI {geo.keywords.stats.byLang?.vi || 0}。
          每组对应一个 <code>/topics/[slug]</code> 落地页（7 语种、TechArticle 结构化数据、术语索引、内链），词表不堆进正文。
        </div>
      )}
      {d && !d.configured && <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">{d.hint}</div>}
      <section>
        <h3 className="mb-2 text-sm font-semibold text-slate-700">关键词分组方案（{kw?.groups?.length || 0} 组）</h3>
        <div className="space-y-2">
          {(kw?.groups || []).map((g: any) => {
            const stat = d?.groups?.find((x: any) => x.id === g.id);
            return (
              <details key={g.id} className="rounded-xl border border-slate-200 p-3">
                <summary className="cursor-pointer text-sm text-slate-700">
                  <span className="me-2 rounded bg-blue-100 px-1.5 py-0.5 text-xs font-semibold text-blue-700">{g.id}</span>
                  <strong>{g.name}</strong>
                  <span className="ms-2 text-xs text-slate-500">{g.priority} · 落地 {g.landing} · {g.terms.length} 词</span>
                  {stat?.avgPosition != null && <span className="ms-2 rounded bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700">平均位次 {stat.avgPosition} · 前10 {stat.top10} 词</span>}
                </summary>
                <div className="mt-2 flex flex-wrap gap-1.5">{g.terms.map((t: string) => <span key={t} className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-600">{t}</span>)}</div>
                <div className="mt-2 text-xs text-slate-500">意图：{g.intent}</div>
              </details>
            );
          })}
        </div>
      </section>
      {d?.configured && (
        <section>
          <h3 className="mb-2 text-sm font-semibold text-slate-700">实际查询词（{d.startDate} ~ {d.endDate}，共 {d.rows?.length || 0} 条）</h3>
          <div className="max-h-80 overflow-y-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs"><thead className="sticky top-0 bg-slate-50 text-slate-600"><tr>
              <th className="p-2">查询词</th><th className="p-2">组</th><th className="p-2">平均位次</th><th className="p-2">展示</th><th className="p-2">点击</th><th className="p-2">CTR</th>
            </tr></thead><tbody>
              {(d.rows || []).slice(0, 120).map((r: any, i: number) => <tr key={i} className="border-t border-slate-100">
                <td className="p-2 text-slate-700">{r.query}</td><td className="p-2">{r.group}</td>
                <td className="p-2"><span className={r.position <= 10 ? "text-emerald-600" : ""}>{r.position?.toFixed(1)}</span></td>
                <td className="p-2">{r.impressions}</td><td className="p-2">{r.clicks}</td><td className="p-2">{(r.ctr * 100).toFixed(1)}%</td>
              </tr>)}
            </tbody></table>
          </div>
        </section>
      )}
      <Banner s={s} />
    </div>
  );
}

/* ---------------- SEO 自检 ---------------- */
function Audit({ api, pw }: { api: ReturnType<typeof useApi>; pw: string }) {
  const [d, setD] = useState<any>(null);
  const [s, setS] = useState<Status>({ kind: "idle", msg: "" });
  async function run() {
    setS({ kind: "loading", msg: "正在抓取线上页面 HTML 并逐项检查（约 10–30 秒）…" });
    try { const r = await api("audit", { method: "POST", body: {} }); setD(r); setS({ kind: "ok", msg: `自检完成：平均 ${r.avgScore} 分，共 ${r.issueCount} 项待改进` }); }
    catch (e: any) { setS({ kind: "error", msg: e.message }); }
  }
  if (!pw) return <p className="text-sm text-slate-500">请先输入后台密码。</p>;
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
        扫描线上 HTML，检查 HTTP 状态、title / description 长度、canonical 是否指向 www、hreflang 7+1、单一 H1、图片 alt、JSON-LD、站内链接、noindex。默认抽查 10 个关键页；这些是<strong>站内可控项</strong>，不代表 Google 实际排名或权重。
      </div>
      <button className={btn} onClick={run} disabled={s.kind === "loading"}>运行 SEO 自检</button>
      <Banner s={s} />
      {d && (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3"><div className="text-xs text-slate-500">平均得分</div><div className="mt-1 text-2xl font-bold text-slate-800">{d.avgScore}</div></div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3"><div className="text-xs text-slate-500">受检页面</div><div className="mt-1 text-2xl font-bold text-slate-800">{d.results.length}</div></div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3"><div className="text-xs text-slate-500">待改进项</div><div className="mt-1 text-2xl font-bold text-slate-800">{d.issueCount}</div></div>
          </div>
          <div className="space-y-2">
            {d.results.map((r: any) => (
              <details key={r.url} className="rounded-xl border border-slate-200 p-3">
                <summary className="cursor-pointer text-xs">
                  <span className={`me-2 rounded px-1.5 py-0.5 font-semibold ${r.score >= 90 ? "bg-emerald-100 text-emerald-700" : r.score >= 70 ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700"}`}>{r.score}</span>
                  <span className="font-mono text-slate-700">{r.url}</span>
                  <span className="ms-2 text-slate-400">{r.issues.length} 项</span>
                </summary>
                <div className="mt-2 space-y-1 text-xs text-slate-600">
                  <div className="text-slate-500">title: {r.title || "—"}</div>
                  <div className="text-slate-500">canonical: {r.canonical || "—"}</div>
                  <div className="text-slate-500">hreflang {r.checks?.hreflangCount} · h1 {r.checks?.h1Count} · JSON-LD {r.checks?.jsonLdCount} · 内链 {r.checks?.internalLinks} · 图片缺 alt {r.checks?.imagesNoAlt}/{r.checks?.imageCount}</div>
                  {r.issues.length ? <ul className="list-inside list-disc text-rose-600">{r.issues.map((x: string, i: number) => <li key={i}>{x}</li>)}</ul> : <div className="text-emerald-600">全部通过</div>}
                </div>
              </details>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

const TABS: { k: Tab; label: string }[] = [
  { k: "overview", label: "概览" }, { k: "meta", label: "Meta / H1 / Alt" }, { k: "docs", label: "技术文档" },
  { k: "urls", label: "URL 与收录" }, { k: "rankings", label: "关键词排名" }, { k: "audit", label: "SEO 自检" },
];

export default function SeoConsole() {
  const locale = useLocale();
  const [tab, setTab] = useState<Tab>("overview");
  const [pw, setPw] = useState("");
  useEffect(() => { const v = sessionStorage.getItem("gdy-admin-pw"); if (v) setPw(v); }, []);
  const setPwAndStore = (v: string) => { setPw(v); sessionStorage.setItem("gdy-admin-pw", v); };
  const api = useApi(pw);

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-50 to-white px-4 py-10">
      <div className="mx-auto w-full max-w-5xl">
        <div className="rounded-2xl border border-sky-100 bg-white/80 p-6 shadow-sm backdrop-blur">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="bg-gradient-to-r from-blue-600 to-sky-400 bg-clip-text text-2xl font-bold text-transparent">GDY · SEO / 技术权威站控制台</h1>
              <p className="mt-1 text-sm text-slate-500">Meta 与 H1/Alt 编辑、技术文档发布、URL 与收录管理、关键词排名跟踪、站内 SEO 自检。</p>
            </div>
            <a href={`/${locale}/admin`} className={ghost}>← 内容后台</a>
          </div>

          <div className="mt-4">
            <label className="mb-1 block text-sm font-medium text-slate-700">后台密码 <span className="text-rose-500">*</span></label>
            <input type="password" value={pw} onChange={(e) => setPwAndStore(e.target.value)} placeholder="ADMIN_PASSWORD" className={inputCls} />
          </div>

          <div className="mt-5 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
            {TABS.map((t) => <button key={t.k} onClick={() => setTab(t.k)} className={tab === t.k ? "rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white" : "rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-200"}>{t.label}</button>)}
          </div>

          <div className="mt-5">
            {tab === "overview" && <Overview api={api} pw={pw} />}
            {tab === "meta" && <MetaEditor api={api} pw={pw} />}
            {tab === "docs" && <DocsEditor api={api} pw={pw} />}
            {tab === "urls" && <UrlManager api={api} pw={pw} />}
            {tab === "rankings" && <Rankings api={api} pw={pw} />}
            {tab === "audit" && <Audit api={api} pw={pw} />}
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-slate-400">
          需在 Vercel 配置 ADMIN_PASSWORD、GITHUB_TOKEN、GITHUB_REPO；GSC 相关功能另需 GSC_CREDENTIALS 与 GSC_SITE_URL。所有写操作经 GitHub API 提交并触发重建。
        </p>
      </div>
    </main>
  );
}
