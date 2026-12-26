import type { MetadataRoute } from "next";
import { languageAlternates } from "@/lib/seo";
import { locales } from "@/i18n/routing";
import { getProductSeries } from "@/lib/products";
import { getIndustryIds } from "@/lib/industries";
import { getNewsSlugs } from "@/lib/news";
import { getDocSlugs } from "@/lib/docs";
import { getTopicSlugs } from "@/lib/geo-topics";
import { getRegionSlugs } from "@/lib/geo-regions";

const SITE_URL = "https://www.gdyfilm.com";

/** 固定栏目页（相对路径） */
const STATIC_PATHS = [
  "",
  "/about",
  "/services",
  "/products",
  "/cases",
  "/selector",
  "/docs",
  "/topics",
  "/regions",
  "/quality",
  "/news",
  "/faq",
  "/contact",
  "/free-sample",
  "/guides/compare-pet-vs-pe",
  "/guides/glossary",
  "/lab",
  "/lab/methods",
  "/lab/data",
  "/lab/selection",
  "/lab/conditions",
  "/lab/updates",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const now = new Date();

  const push = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "weekly") => {
    for (const locale of locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: now,
        changeFrequency,
        priority,
        // hreflang：全站 672+ 页逐条声明 7 个语言版本 + x-default
        alternates: { languages: languageAlternates(path) },
      });
    }
  };

  // 栏目页
  for (const p of STATIC_PATHS) {
    push(p, p === "" ? 1 : 0.8);
  }

  // 全部型号详情页
  const codes = getProductSeries("en")
    .flatMap((s) => s.models)
    .map((m) => m.code)
    .filter((c): c is string => Boolean(c));
  for (const code of codes) {
    push(`/products/${code}`, 0.7);
  }

  // 行业应用详情页
  for (const id of getIndustryIds()) {
    push(`/cases/${id}`, 0.7);
  }

  // 新闻详情页
  for (const slug of getNewsSlugs()) {
    push(`/news/${slug}`, 0.5, "monthly");
  }

  // 技术文档 / 方案 / 案例 / 白皮书详情页（技术权威站核心内容层）
  for (const slug of getDocSlugs()) {
    push(`/docs/${slug}`, 0.7, "monthly");
  }

  // GEO 关键词主题落地页（12 组术语，7 语种）
  for (const slug of getTopicSlugs()) {
    push(`/topics/${slug}`, 0.7, "monthly");
  }

  // GEO 区域落地页（5 个区域，7 语种）
  for (const slug of getRegionSlugs()) {
    push(`/regions/${slug}`, 0.7, "monthly");
  }

  return entries;
}
export const dynamic = "force-static";
