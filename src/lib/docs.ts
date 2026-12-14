// 技术文档 / 技术方案 / 案例 / 白皮书内容数据层。
// 文件存放 content/docs/*.md，frontmatter 内含 7 语种 title / excerpt / body。
// 后台「技术文档」标签页直接增删改这些文件，无需改代码。
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Locale } from "@/i18n/routing";

export type DocType = "guide" | "solution" | "case" | "whitepaper";
export const DOC_TYPES: DocType[] = ["guide", "solution", "case", "whitepaper"];

export interface DocPost {
  slug: string;
  date: string;
  type: DocType;
  cover?: string;
  title: Partial<Record<Locale, string>>;
  excerpt: Partial<Record<Locale, string>>;
  body: Partial<Record<Locale, string[]>>;
}

const DOCS_DIR = path.join(process.cwd(), "content", "docs");

function loadDocs(): DocPost[] {
  if (!fs.existsSync(DOCS_DIR)) return [];
  return fs
    .readdirSync(DOCS_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((f) => {
      const { data } = matter(fs.readFileSync(path.join(DOCS_DIR, f), "utf8"));
      return {
        slug: String(data.slug ?? f.replace(/\.md$/, "")),
        date: String(data.date ?? "1970-01-01"),
        type: (DOC_TYPES.includes(data.type) ? data.type : "guide") as DocType,
        cover: data.cover ? String(data.cover) : undefined,
        title: (data.title ?? {}) as Partial<Record<Locale, string>>,
        excerpt: (data.excerpt ?? {}) as Partial<Record<Locale, string>>,
        body: (data.body ?? {}) as Partial<Record<Locale, string[]>>,
      } satisfies DocPost;
    });
}

const docs = loadDocs();

export function getAllDocs(): DocPost[] {
  return [...docs].sort((a, b) => b.date.localeCompare(a.date));
}
export function getDocBySlug(slug: string): DocPost | undefined {
  return docs.find((d) => d.slug === slug);
}
export function getDocSlugs(): string[] {
  return docs.map((d) => d.slug);
}
export function pick<T>(field: Partial<Record<Locale, T>> | undefined, locale: Locale): T | string {
  if (!field) return "";
  if (field[locale] !== undefined) return field[locale] as T;
  if (field.en !== undefined) return field.en as T;
  return (Object.values(field)[0] as T) ?? "";
}
