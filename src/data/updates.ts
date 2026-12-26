/**
 * 「每日更新标准」数据层。
 *
 * 对标依据是可核实的行业头部公开技术文档做法：
 *  - 3M™ Industrial Protective Film 7070UV / 87630A Technical Data Sheet
 *    （Last Revision Date / Supersedes、Typical Physical Properties 按 ASTM D3330 / D3652 / D3759
 *     标注测试方法、Technical Information Note 典型值声明、Application Techniques、
 *     Storage and Shelf Life、Industry Specifications、ISO 9001 Statement）
 *  - Nitto Denko SPV-P / FIBERGUARD 产品页（Properties 带 [Test method] 脚注、
 *     ISO 29862 / 29864 / 4892-2、Precautions 与 Datasheet / SDS / Brochure 下载）
 *
 * 本文件只写「标准、口径、来源」，不写虚构试验结论、价格或客户名称。
 * 更新日志与数据快照状态一律从真实文章文件与 data/analytics/latest.json 实时计算。
 */

import fs from "node:fs";
import path from "node:path";
import { getAllNews } from "@/lib/news";

export const UPDATES_VERSION = "1.0";
export const UPDATES_DATE = "2026-12-26";

export interface UpdateStandard {
  id: string;
  title: string;
  desc: string;
  bench: string;
}

export interface UpdateCopy {
  badge: string;
  title: string;
  subtitle: string;
  intro: string;
  standardsTitle: string;
  standardsIntro: string;
  benchLabel: string;
  checklistTitle: string;
  checklistIntro: string;
  checklist: { title: string; desc: string; cadence: string }[];
  logTitle: string;
  logIntro: string;
  logColumns: { date: string; article: string; langs: string; methods: string; standard: string; link: string };
  logEmpty: string;
  scoreLabel: string;
  snapshotTitle: string;
  snapshotIntro: string;
  staleNote: string;
  snapshotLabels: {
    generated: string;
    window: string;
    sources: string;
    records: string;
    status: string;
  };
  versionTitle: string;
  versionBody: string;
  versionLabel: string;
  updatedLabel: string;
}

const zhStandards: UpdateStandard[] = [
  { id: "GDY-DU-01", title: "每个数值都带测试方法", desc: "剥离力、厚度、耐温、耐候等数值必须写明对应的 GB/T 2792、ASTM D3330、ISO 29862 等方法与调节条件，不出现无口径的孤立数字。", bench: "3M 7070UV TDS：Typical Physical Properties 逐行标注 ASTM D3652 / D3330 / D3759 / D3833；Nitto FIBERGUARD 标注 ISO 29862 / 29864 / 4892-2。" },
  { id: "GDY-DU-02", title: "参数表优先于散落叙述", desc: "关键规格以「属性 | 测试条件 | 典型区间 | 方法」表格呈现，同行可以直接复制到自己的规格表比对。", bench: "3M TDS 的 Typical Physical Properties / Typical Performance Characteristics 双表；Nitto 产品页 Properties 表带 [Test method] 脚注。" },
  { id: "GDY-DU-03", title: "典型值声明与适用边界", desc: "明确写出数据为典型区间、受基材与环境影响、不构成规格保证；不把典型值写成承诺值。", bench: "3M Technical Information Note 与「should not be used for specification purposes」；Nitto「typical values, not guaranteed performance」。" },
  { id: "GDY-DU-04", title: "章节化与可引用锚点", desc: "每篇至少 3 个固定章节并生成目录锚点，引用时能指向具体章节而不是整页。", bench: "3M TDS 固定 Product Description / Features / Technical Information / Application Techniques / Storage and Shelf Life 结构。" },
  { id: "GDY-DU-05", title: "问句式直答与 FAQ 结构化", desc: "把用户真实搜索的 what / why / how / 安全吗 一类问句写成独立问答，同时输出 FAQPage 结构化数据。", bench: "对应 Nitto / 3M 产品页的 Applications / Precautions 问答式条目；本站以 GSC 真实搜索词为选题依据。" },
  { id: "GDY-DU-06", title: "7 语种同步发布", desc: "中、英、越、泰、印尼、马来、阿拉伯语同日上线，标题、摘要、正文、章节与参考标准同步，不做机翻占位。", bench: "Nitto 分地区多语站点（tw/en、au/en）；3M TDS 按 English-US / English-EU 分版发布。" },
  { id: "GDY-DU-07", title: "版本治理与修订日期", desc: "文章保留发布日期与最后修订日期，结构化数据输出 dateModified，栏目公开版本号与勘误机制。", bench: "3M TDS 的 Last Revision Date / Supersedes；本栏目 GDY-SP 公开版本与 GDY-DU 更新标准编号。" },
  { id: "GDY-DU-08", title: "来源标注与可追溯", desc: "行业数据、标准与图表标注来源与采集窗口，方法编号可回链到 GDY-SP-M 口径，异常与缺失如实说明。", bench: "3M ISO Statement / Information 声明；Nitto Datasheet / SDS / Brochure 下载与「资料截至发行日」说明。" },
];

const enStandards: UpdateStandard[] = [
  { id: "GDY-DU-01", title: "Every number carries a test method", desc: "Peel, thickness, temperature and weathering figures state the method and conditioning (GB/T 2792, ASTM D3330, ISO 29862 ...) instead of appearing as unqualified claims.", bench: "3M 7070UV TDS lists ASTM D3652 / D3330 / D3759 / D3833 per property; Nitto FIBERGUARD cites ISO 29862 / 29864 / 4892-2." },
  { id: "GDY-DU-02", title: "Parameter tables before prose", desc: "Key specs are given as a property | condition | typical range | method table that peers can copy into their own specification sheets.", bench: "3M Typical Physical Properties / Typical Performance Characteristics tables; Nitto Properties table with [Test method] footnotes." },
  { id: "GDY-DU-03", title: "Typical-value statement and limits", desc: "Data is declared a typical range subject to substrate and environment, never a guaranteed specification value.", bench: "3M Technical Information Note ('should not be used for specification purposes'); Nitto 'typical values, not guaranteed performance'." },
  { id: "GDY-DU-04", title: "Sections with citable anchors", desc: "At least three stable sections per article plus a table of contents, so a citation can point to a section rather than a whole page.", bench: "3M TDS fixed structure: Product Description / Features / Technical Information / Application Techniques / Storage and Shelf Life." },
  { id: "GDY-DU-05", title: "Question-led answers with FAQ markup", desc: "Real what / why / how / is-it-safe queries are answered as standalone Q&A and exposed as FAQPage structured data.", bench: "Applications / Precautions Q&A style on Nitto and 3M product pages; topics are chosen from real GSC search queries." },
  { id: "GDY-DU-06", title: "Seven languages on the same day", desc: "Chinese, English, Vietnamese, Thai, Indonesian, Malay and Arabic ship together with matching titles, summaries, sections and reference methods.", bench: "Nitto regional multilingual sites (tw/en, au/en); 3M publishes English-US / English-EU TDS editions." },
  { id: "GDY-DU-07", title: "Version control and revision date", desc: "Articles keep a publish date and a last-revision date, emit dateModified, and the hub publishes its version plus an errata route.", bench: "3M Last Revision Date / Supersedes; this hub's GDY-SP public version and GDY-DU standard IDs." },
  { id: "GDY-DU-08", title: "Attribution and traceability", desc: "Industry data, standards and charts name their source and collection window; method IDs link back to GDY-SP-M, and gaps are stated plainly.", bench: "3M ISO Statement / Information notices; Nitto Datasheet / SDS / Brochure downloads and 'as of the date issued' wording." },
];

const zh: UpdateCopy = {
  badge: "每日更新标准 · 公开可引用",
  title: "把「每天更新」写成可核对的标准",
  subtitle: "GDY Daily Update Standard GDY-DU：对标行业头部技术文档的更新口径",
  intro: "行业头部企业并不是靠发文数量建立技术权威，而是靠每个数值都能追到测试方法、每份文档都有修订日期、每项声明都写清适用边界。本站把这套做法固化为 8 条每日更新标准，公开编号、公开版本、公开更新日志，便于同行引用与勘误。",
  standardsTitle: "8 条硬标准",
  standardsIntro: "每条给出对标依据，来自 3M 与 Nitto Denko 可公开查阅的技术数据表与产品页，不是自评指标。",
  benchLabel: "对标依据",
  checklistTitle: "每天实际更新什么",
  checklistIntro: "更新不止于新增一篇文章；以下三类内容按固定节奏由仓库与后台数据驱动。",
  checklist: [
    { title: "7 语种技术文章", desc: "每天 1 篇，按 GSC 真实搜索需求选题，带章节、参数表、问句解答、参考方法与来源标注。", cadence: "每日 1 篇 · 7 语种" },
    { title: "GA4 / GSC 数据快照", desc: "近 28 天流量趋势、15 国访客地域、50 个搜索词、50 个落地页与 sitemap 收录状态。", cadence: "每日同步 · 工作流提交" },
    { title: "站点地图与结构化数据", desc: "新增文章与栏目页自动进入 sitemap、hreflang、canonical 与 Article / FAQPage / Dataset 结构化数据。", cadence: "随发布自动重建" },
  ],
  logTitle: "最近更新日志",
  logIntro: "从仓库内真实文章文件生成；语种数按实际填写的正文语种统计，参考方法取自文章声明，达标分按 GDY-DU 八项由正文实时计算。标准自 v1.0 起向前生效，历史文章不回溯改造。",
  logColumns: { date: "日期", article: "文章", langs: "语种", methods: "参考方法", standard: "GDY-DU 达标", link: "链接" },
  logEmpty: "暂无文章记录",
  scoreLabel: "最近 14 篇平均达标",
  snapshotTitle: "后台数据快照状态",
  snapshotIntro: "读取 data/analytics/latest.json，由每日同步工作流写入；状态与缺失如实显示，不补造数据。",
  staleNote: "数据同步滞后 {n} 天：最近一次成功同步为 {day}。失败原因以 GitHub Actions 运行日志为准，本站不补造或回填数据。",
  snapshotLabels: { generated: "最近同步", window: "采集窗口", sources: "数据源", records: "记录数", status: "状态" },
  versionTitle: "版本与勘误",
  versionBody: "本标准编号 GDY-DU-01 至 GDY-DU-08，公开版本 v1.0。引用时请标注栏目名、标准编号与版本；发现口径或数据问题，可通过官网联系渠道提交勘误，修订后更新最后修订日期并在本页留痕。数值口径与测试方法定义以 GDY-SP-M 系列为准。",
  versionLabel: "公开版本",
  updatedLabel: "最近更新",
};

const en: UpdateCopy = {
  badge: "Daily Update Standard · Open for citation",
  title: "Making 'daily updates' an auditable standard",
  subtitle: "GDY Daily Update Standard GDY-DU: benchmarked against top-tier technical documentation",
  intro: "Technical authority in this industry does not come from publishing volume. It comes from every figure tracing back to a test method, every document carrying a revision date, and every claim stating its limits. This hub fixes that practice as eight daily-update standards with public IDs, a public version and a public change log.",
  standardsTitle: "Eight hard standards",
  standardsIntro: "Each standard names its benchmark from publicly available 3M and Nitto Denko technical data sheets and product pages, not a self-assigned score.",
  benchLabel: "Benchmark",
  checklistTitle: "What actually updates every day",
  checklistIntro: "Updating is more than adding an article; three content classes run on fixed cadences driven by the repository and back-end data.",
  checklist: [
    { title: "One technical article in 7 languages", desc: "One article per day, chosen from real GSC search demand, with sections, a parameter table, Q&A, reference methods and attribution.", cadence: "1 per day · 7 languages" },
    { title: "GA4 / GSC data snapshot", desc: "28-day traffic trend, 15 visitor countries, 50 queries, 50 landing pages and sitemap index status.", cadence: "Daily sync · workflow commit" },
    { title: "Sitemap & structured data", desc: "New articles and hub pages automatically enter sitemap, hreflang, canonical and Article / FAQPage / Dataset markup.", cadence: "Rebuilt on every publish" },
  ],
  logTitle: "Recent update log",
  logIntro: "Generated from the real article files; language count reflects filled body languages, methods come from each article's declaration and scores are computed live from the body against the eight GDY-DU standards. The standard applies forward from v1.0; historical articles are not retrofitted.",
  logColumns: { date: "Date", article: "Article", langs: "Lang", methods: "Methods", standard: "GDY-DU", link: "Link" },
  logEmpty: "No article records",
  scoreLabel: "Avg. score, last 14 articles",
  snapshotTitle: "Back-end snapshot status",
  snapshotIntro: "Read from data/analytics/latest.json written by the daily sync workflow; status and gaps are shown as-is.",
  staleNote: "Snapshot is {n} days behind: the last successful sync was {day}. See the GitHub Actions run log for the failure cause; this site does not fabricate or backfill data.",
  snapshotLabels: { generated: "Last sync", window: "Window", sources: "Sources", records: "Records", status: "Status" },
  versionTitle: "Version & errata",
  versionBody: "This standard is numbered GDY-DU-01 to GDY-DU-08, public version v1.0. Cite the hub name, standard ID and version. Report definition or data issues through the site's contact channel; accepted corrections update the last-revision date and leave a trace on this page. Numeric definitions follow the GDY-SP-M method series.",
  versionLabel: "Public version",
  updatedLabel: "Last updated",
};

export function updatesFor(locale: string) {
  return locale === "zh"
    ? { copy: zh, standards: zhStandards }
    : { copy: en, standards: enStandards };
}

export interface UpdateLogRow {
  date: string;
  slug: string;
  title: string;
  langs: number;
  methods: string;
  score: number;
}

const clean = (s: string) => String(s || "").trim().replace(/^["']|["']$/g, "");
const countPrefix = (arr: string[], re: RegExp) => arr.filter((p) => re.test(clean(p))).length;

/** 与 scripts/publish-article.mjs 的 GDY-DU-01~08 校验口径一致，由文章正文实时计算。 */
export function standardScore(post: {
  standards?: string;
  updated?: string;
  source?: unknown;
  body?: Partial<Record<string, string[]>>;
}): number {
  const body = post.body || {};
  const en = body.en || [];
  const all = Object.values(body).flatMap((v) => (Array.isArray(v) ? v : []));
  const text = all.join(" ");
  const links = (text.match(/\]\(\/[a-z]/g) || []).length;
  const sections = ["en", "zh", "vi", "th", "id", "ms", "ar"].map((l) =>
    countPrefix(body[l] || [], /^## /)
  );
  return [
    Boolean(post.standards) || /\b(ASTM|ISO|GB\/T|EN |JIS)\s?[A-Z0-9]/.test(text),
    countPrefix(en, /^\|/) >= 3,
    countPrefix(en, /^> /) >= 1,
    sections[0] >= 3,
    countPrefix(en, /^Q:/) >= 2,
    sections.every((n) => n >= 3),
    /^\d{4}-\d{2}-\d{2}$/.test(post.updated || ""),
    Boolean(post.source) || (links >= 4 && /\]\(\/lab/.test(text)),
  ].filter(Boolean).length;
}

/** 由真实文章文件生成更新日志（构建期执行）。 */
export function getUpdateLog(limit = 14): UpdateLogRow[] {
  return getAllNews()
    .slice(0, limit)
    .map((p) => ({
      date: p.date,
      slug: p.slug,
      title: p.title.en || p.title.zh || p.slug,
      langs: Object.values(p.body || {}).filter((v) => Array.isArray(v) && v.length > 0).length,
      methods: p.standards || "—",
      score: standardScore(p),
    }));
}

export interface SnapshotInfo {
  generated_at: string;
  window: string;
  sources: number;
  records: number;
  partial: boolean;
  errors: number;
}

/** 读取每日同步工作流产出的真实快照。文件缺失时返回 null，页面显示「尚未同步」。 */
export function getSnapshotInfo(): SnapshotInfo | null {
  try {
    const p = path.join(process.cwd(), "data", "analytics", "latest.json");
    if (!fs.existsSync(p)) return null;
    const d = JSON.parse(fs.readFileSync(p, "utf8"));
    const src = (d.sources || {}) as Record<string, { rows?: unknown[] }>;
    const records = Object.values(src).reduce(
      (n, s) => n + (Array.isArray(s?.rows) ? s.rows.length : 0),
      0
    );
    const w = d.window || {};
    return {
      generated_at: String(d.generated_at || "—"),
      window: String(w.gsc_start && w.gsc_end ? `${w.gsc_start} ~ ${w.gsc_end}` : w.ga4 || "—"),
      sources: Object.keys(src).length,
      records,
      partial: Boolean(d.partial),
      errors: Object.keys(d.errors || {}).length,
    };
  } catch {
    return null;
  }
}
