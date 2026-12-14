// GEO 关键词主题页数据层：读取 content/geo-topics.json 与 content/geo-keywords.json。
// 12 个主题 × 7 语种，正文与 SEO 标题由模板拼装，避免把词表堆进正文造成堆砌。
import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n/routing";
import { topicsDict } from "@/lib/topics-i18n";

export interface GeoKeywordTerm {
  raw: string;
  display: string;
  lang: "en" | "vi" | "th";
  group: string;
  landing: string;
}
export interface GeoKeywordsFile {
  version: number;
  updatedAt: string;
  source: string;
  note: string;
  stats: { rawTokens: number; unique: number; duplicates: number; byLang: Record<string, number>; groups: number };
  terms: GeoKeywordTerm[];
}
export interface GeoTopic {
  id: string;
  slug: string;
  priority: "P0" | "P1" | "P2";
  intent: string;
  landing: string;
  name: Record<Locale, string>;
  lead: Record<Locale, string>;
  fact: Record<Locale, string>;
  related: string[];
  terms: string[];
  termCount: number;
}
export interface GeoTopicsFile {
  version: number;
  updatedAt: string;
  note: string;
  locales: Locale[];
  topics: GeoTopic[];
}

const DIR = path.join(process.cwd(), "content");

function read<T>(file: string, fallback: T): T {
  try {
    return JSON.parse(fs.readFileSync(path.join(DIR, file), "utf8")) as T;
  } catch {
    return fallback;
  }
}

const topicsFile = read<GeoTopicsFile>("geo-topics.json", { version: 0, updatedAt: "", note: "", locales: [], topics: [] });
const keywordsFile = read<GeoKeywordsFile>("geo-keywords.json", {
  version: 0, updatedAt: "", source: "", note: "",
  stats: { rawTokens: 0, unique: 0, duplicates: 0, byLang: {}, groups: 0 }, terms: [],
});

export function getAllTopics(): GeoTopic[] { return topicsFile.topics; }
export function getTopicBySlug(slug: string): GeoTopic | undefined {
  return topicsFile.topics.find((t) => t.slug === slug);
}
export function getTopicSlugs(): string[] { return topicsFile.topics.map((t) => t.slug); }
export function getAllTerms(): GeoKeywordTerm[] { return keywordsFile.terms; }
export function getGeoStats() { return keywordsFile.stats; }
export function getTermsBySlug(slug: string): GeoKeywordTerm[] {
  return keywordsFile.terms.filter((t) => t.landing === `/topics/${slug}`);
}
export function getTermsByGroup(id: string): GeoKeywordTerm[] {
  return keywordsFile.terms.filter((t) => t.group === id);
}

function loc(v: Record<Locale, string>, locale: string): string {
  return v[locale as Locale] || v.en || "";
}
export function topicName(t: GeoTopic, locale: string) { return loc(t.name, locale); }
export function topicLead(t: GeoTopic, locale: string) { return loc(t.lead, locale); }
export function topicFact(t: GeoTopic, locale: string) { return loc(t.fact, locale); }

/** 段 1：组特定定义（模板 + 该组 7 语种事实句） */
export function topicIntro(t: GeoTopic, locale: string): string {
  const d = topicsDict(locale);
  return d.introTpl.replace("{name}", topicName(t, locale)).replace("{lead}", topicLead(t, locale)) + topicFact(t, locale);
}

/** 三段正文：组特定定义 + 站点公开事实 + 工具与验证内链 */
export function topicBody(t: GeoTopic, locale: string): string[] {
  const d = topicsDict(locale);
  return [topicIntro(t, locale), d.body2, d.body3];
}

export interface TopicSeo { title: string; description: string; h1: string; keywords: string[] }
/** SEO 元数据：每页唯一，来自组名 / 主词 / 组特定事实句 */
export function topicSeo(t: GeoTopic, locale: string): TopicSeo {
  const name = topicName(t, locale);
  const lead = topicLead(t, locale);
  const fact = topicFact(t, locale);
  const desc = `${lead} — ${fact}`.replace(/\s+/g, " ").slice(0, 158);
  return {
    title: `${name} | GDY`,
    description: desc,
    h1: name,
    keywords: getTermsBySlug(t.slug).slice(0, 8).map((x) => x.display.toLowerCase()),
  };
}

/** 供后台 / GSC 分组跟踪使用的 12 组（词组为规范小写短语） */
export function topicGroupsForSeo() {
  return topicsFile.topics.map((t) => ({
    id: t.id,
    name: t.name.en,
    intent: t.intent,
    priority: t.priority,
    landing: t.landing,
    terms: getTermsBySlug(t.slug).map((x) => x.display.toLowerCase()),
  }));
}
