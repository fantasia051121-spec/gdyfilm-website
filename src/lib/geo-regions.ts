// 区域 GEO 页面数据层：读取 content/geo-regions.json。
// 不虚构本地实体；NAP 统一来自 content/company.json（经 src/lib/site.ts）。
import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n/routing";
import { regionsDict } from "@/lib/regions-i18n";
import { topicsDict } from "@/lib/topics-i18n";

export interface RegionTerm { term: string; derived: boolean }
export interface GeoRegion {
  id: string;
  slug: string;
  countryCode: string;
  localeHint: Locale;
  seaPorts: boolean;
  audienceKeys: string[];
  name: Record<Locale, string>;
  lead: Record<Locale, string>;
  fact: Record<Locale, string>;
  terms: RegionTerm[];
  landing: string;
}
export interface GeoRegionsFile {
  version: number; updatedAt: string; note: string; locales: Locale[]; regions: GeoRegion[];
}

const FALLBACK: GeoRegionsFile = { version: 0, updatedAt: "", note: "", locales: [], regions: [] };
let cached: GeoRegionsFile | null = null;
function load(): GeoRegionsFile {
  if (cached) return cached;
  try {
    const raw = JSON.parse(fs.readFileSync(path.join(process.cwd(), "content", "geo-regions.json"), "utf8")) as GeoRegionsFile;
    raw.regions = raw.regions.map((r) => ({ ...r, landing: `/regions/${r.slug}` }));
    cached = raw;
  } catch { cached = FALLBACK; }
  return cached;
}

export function getAllRegions(): GeoRegion[] { return load().regions; }
export function getRegionBySlug(slug: string): GeoRegion | undefined { return load().regions.find((r) => r.slug === slug); }
export function getRegionSlugs(): string[] { return load().regions.map((r) => r.slug); }

function loc(v: Record<Locale, string>, locale: string) { return v[locale as Locale] || v.en || ""; }
export function regionName(r: GeoRegion, locale: string) { return loc(r.name, locale); }
export function regionLead(r: GeoRegion, locale: string) { return loc(r.lead, locale); }
export function regionFact(r: GeoRegion, locale: string) { return loc(r.fact, locale); }
export function regionAudience(r: GeoRegion, locale: string): string[] {
  const d = regionsDict(locale);
  return r.audienceKeys.map((k) => d.audienceLabels[k] || k);
}
/** 区域词的规范写法：CamelCase 词根拆成可读词组，已是自然语句的保持原样 */
export function regionTermDisplay(term: string): string {
  if (/\s/.test(term) || /[\u0E00-\u0E7F\u00C0-\u1EF9]/.test(term)) return term;
  return term.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
}

export function regionIntro(r: GeoRegion, locale: string): string {
  const d = regionsDict(locale);
  return d.introTpl.replace("{name}", regionName(r, locale)).replace("{edition}", r.localeHint.toUpperCase()).replace("{lead}", regionLead(r, locale)) + regionFact(r, locale);
}
export function regionBody(r: GeoRegion, locale: string): string[] {
  const d = regionsDict(locale);
  return [regionIntro(r, locale), d.body2, d.body3];
}
export interface RegionSeo { title: string; description: string; h1: string; keywords: string[] }
export function regionSeo(r: GeoRegion, locale: string): RegionSeo {
  const name = regionName(r, locale), lead = regionLead(r, locale), fact = regionFact(r, locale);
  return {
    title: `${name} | ${lead} | GDY`,
    description: `${lead} — ${fact}`.replace(/\s+/g, " ").slice(0, 158),
    h1: `${name} · ${lead}`,
    keywords: r.terms.map((t) => regionTermDisplay(t.term).toLowerCase()),
  };
}

/** 结构化数据里的服务区域：Country/Place，不写虚构坐标、地址或本地实体 */
export function regionAreaServedLd(r: GeoRegion, locale: string) {
  const base: Record<string, unknown> = { name: regionName(r, locale) };
  if (r.countryCode) return { "@type": "Country", ...base, identifier: r.countryCode };
  return { "@type": "Place", ...base };
}

/** 区域页承接页内链（与主题页共用锚文本口径） */
export const REGION_RELATED = ["/products", "/topics", "/selector", "/free-sample", "/contact"];
export function regionLinkLabels(locale: string) { return topicsDict(locale).linkLabels; }
