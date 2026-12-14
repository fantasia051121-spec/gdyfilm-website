// SEO 元数据数据层：Meta 标题 / 描述 / H1 / 关键词 / 图片 Alt 的唯一可编辑来源。
// 后台写入 content/seo-meta.json → 提交 GitHub → Vercel 重建 → 页面的 generateMetadata 读取。
import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n/routing";

export interface RouteSeo {
  title?: string;
  description?: string;
  h1?: string;
  keywords?: string[];
}

export interface SeoMetaFile {
  version: number;
  updatedAt: string;
  /** key 为不含语种前缀的路径，如 "/"、"/quality"、"/products/GDY-007" */
  routes: Record<string, Partial<Record<Locale, RouteSeo>>>;
  /** key 为图片路径，如 "/images/products/gdy-001.jpg" */
  alt: Record<string, Partial<Record<Locale, string>>>;
}

const FILE = path.join(process.cwd(), "content", "seo-meta.json");
const EMPTY: SeoMetaFile = { version: 1, updatedAt: "", routes: {}, alt: {} };

let cache: SeoMetaFile | null = null;

export function loadSeoMeta(): SeoMetaFile {
  if (cache) return cache;
  try {
    cache = JSON.parse(fs.readFileSync(FILE, "utf8")) as SeoMetaFile;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

/** 只读重置（后台保存后同进程内让新值生效，开发机用） */
export function resetSeoMetaCache(data?: SeoMetaFile) {
  cache = data ?? null;
}

/** 取某路线某语种的 SEO 字段，缺失语种回落英文，再回落空对象 */
export function getRouteSeo(key: string, locale: string): RouteSeo {
  const byLocale = loadSeoMeta().routes[key];
  if (!byLocale) return {};
  return byLocale[locale as Locale] ?? byLocale.en ?? {};
}

/** 拼装 Next.js metadata 的 title/description；未配置时返回 undefined，让原逻辑接管 */
export function seoTitleDescription(key: string, locale: string) {
  const s = getRouteSeo(key, locale);
  return {
    title: s.title || undefined,
    description: s.description || undefined,
    keywords: s.keywords?.length ? s.keywords : undefined,
  };
}

/** 图片 Alt：后台可覆盖，未配置时回落到调用方给的语义化文本 */
export function getImageAlt(src: string | undefined, locale: string, fallback: string): string {
  if (!src) return fallback;
  const a = loadSeoMeta().alt[src];
  if (!a) return fallback;
  return a[locale as Locale] || a.en || fallback;
}

/** 后台可编辑的固定路线清单（与 sitemap STATIC_PATHS 对齐） */
export const SEO_ROUTES: { key: string; label: string; priority: string }[] = [
  { key: "/", label: "首页 / Home", priority: "P0" },
  { key: "/products", label: "产品中心 / Products", priority: "P0" },
  { key: "/quality", label: "品质与技术 / Quality", priority: "P0" },
  { key: "/selector", label: "60 秒选型器 / Selector", priority: "P0" },
  { key: "/docs", label: "技术文档中心 / Docs", priority: "P0" },
  { key: "/topics", label: "主题索引 / Topics", priority: "P0" },
  { key: "/regions", label: "区域索引 / Regions", priority: "P0" },
  { key: "/cases", label: "行业案例 / Cases", priority: "P1" },
  { key: "/services", label: "服务 / Services", priority: "P1" },
  { key: "/about", label: "关于我们 / About", priority: "P1" },
  { key: "/news", label: "新闻与洞察 / News", priority: "P1" },
  { key: "/faq", label: "常见问题 / FAQ", priority: "P2" },
  { key: "/free-sample", label: "免费样品 / Free Sample", priority: "P1" },
  { key: "/guides/compare-pet-vs-pe", label: "指南：PET vs PE", priority: "P2" },
  { key: "/guides/glossary", label: "指南：术语表", priority: "P2" },
  { key: "/contact", label: "联系 / Contact", priority: "P2" },
];

/** 结构校验：后台 PUT 前拦住脏数据 */
export function validateSeoMeta(data: unknown): string | null {
  if (!data || typeof data !== "object") return "数据必须是对象";
  const d = data as SeoMetaFile;
  if (!d.routes || typeof d.routes !== "object") return "缺少 routes";
  if (!d.alt || typeof d.alt !== "object") return "缺少 alt";
  for (const [k, v] of Object.entries(d.routes)) {
    if (!k.startsWith("/")) return `路线 key 必须以 / 开头：${k}`;
    if (!v || typeof v !== "object") return `路线 ${k} 的值必须是对象`;
    for (const [loc, r] of Object.entries(v)) {
      if (!r || typeof r !== "object") return `${k}/${loc} 必须是对象`;
      const s = r as RouteSeo;
      if (s.title && s.title.length > 120) return `${k}/${loc} title 超过 120 字符`;
      if (s.description && s.description.length > 320) return `${k}/${loc} description 超过 320 字符`;
      if (s.keywords && (!Array.isArray(s.keywords) || s.keywords.some((x) => typeof x !== "string")))
        return `${k}/${loc} keywords 必须是字符串数组`;
    }
  }
  return null;
}
