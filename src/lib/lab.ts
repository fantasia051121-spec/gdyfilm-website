/**
 * Lab 栏目的实时数据层：所有统计与选型矩阵从站点现有公开数据源计算，不硬编码记录数。
 * 数据源：
 *  - content/products.json（在产目录 / 规格字段）
 *  - content/industries.json（行业工况）
 *  - content/news/*.md（技术文章）
 *  - src/data/guides.ts（术语表）
 *  - src/data/lab.ts（方法 / 字段 / 数据集定义）
 */
import industriesRaw from "../../content/industries.json";
import { productSeries, pickI18n, pickI18nList, type ProductModel } from "@/lib/products";
import { glossaryContent } from "@/data/guides";
import { getAllNews } from "@/lib/news";
import { labFor, type LabCopy } from "@/data/lab";
import type { Locale } from "@/i18n/routing";

export type LabStatKey =
  | "models"
  | "series"
  | "specFields"
  | "specRows"
  | "industries"
  | "terms"
  | "news"
  | "methods"
  | "fields";

export type LabStats = Record<LabStatKey, number>;

const normalize = (locale: string): Locale =>
  (["en", "zh", "vi", "th", "id", "ms", "ar"] as const).includes(locale as Locale)
    ? (locale as Locale)
    : "en";

/** 全部启用的原始型号（保持 series 关联） */
function active(): { seriesName: string; seriesCode: string; model: ProductModel }[] {
  return productSeries
    .filter((s) => s.enabled !== false)
    .flatMap((s) =>
      s.models
        .filter((m) => m.enabled !== false)
        .map((m) => ({
          seriesName: pickI18n(s.name, "en"),
          seriesCode: s.code || s.id,
          model: m,
        }))
    );
}

export function getLabStats(locale = "en"): LabStats {
  const c = labFor(locale);
  const rows = active();
  const specRows = rows.flatMap((r) => r.model.specs ?? []);
  return {
    models: rows.length,
    series: productSeries.filter((s) => s.enabled !== false).length,
    specFields: new Set(specRows.map((s) => s.id)).size,
    specRows: specRows.length,
    industries: industriesRaw.industries.length,
    terms: glossaryContent.en.groups.reduce((n, g) => n + g.terms.length, 0),
    news: getAllNews().length,
    methods: c.methodsList.length,
    fields: c.fields.length,
  };
}

/** 规格字段覆盖度：某字段被多少个在产型号记录，按覆盖数降序 */
export function getSpecFieldCoverage(locale = "en"): {
  id: string;
  label: string;
  count: number;
  ratio: number;
}[] {
  const loc = normalize(locale);
  const rows = active();
  const total = rows.length || 1;
  const counts = new Map<string, { count: number; label: string }>();
  for (const r of rows) {
    const seen = new Set<string>();
    for (const spec of r.model.specs ?? []) {
      if (seen.has(spec.id)) continue;
      seen.add(spec.id);
      const prev = counts.get(spec.id);
      const label = pickI18n(spec.label, loc) || spec.id;
      counts.set(spec.id, { count: (prev?.count ?? 0) + 1, label: prev?.label || label });
    }
  }
  return [...counts.entries()]
    .map(([id, v]) => ({ id, label: v.label, count: v.count, ratio: Math.round((v.count / total) * 100) }))
    .sort((a, b) => b.count - a.count || a.id.localeCompare(b.id));
}

/** 规格字段标签的可读化（跨语种：优先本地化 label，缺失时用 id） */
const FIELD_FALLBACK: Record<string, { en: string; zh: string }> = {
  thickness: { en: "Thickness", zh: "厚度" },
  peel: { en: "Peel strength", zh: "剥离力" },
  width: { en: "Width", zh: "幅宽" },
  length: { en: "Roll length", zh: "卷长" },
  colour: { en: "Colour", zh: "颜色" },
  color: { en: "Colour", zh: "颜色" },
  print: { en: "Printing", zh: "印刷" },
  temp: { en: "Temperature", zh: "耐温" },
  adhesive: { en: "Adhesive system", zh: "胶系" },
  "base-film": { en: "Base film", zh: "基材" },
  transmittance: { en: "Transmittance", zh: "透光率" },
  haze: { en: "Haze", zh: "雾度" },
  resistivity: { en: "Surface resistance", zh: "表面电阻" },
  hardness: { en: "Pencil hardness", zh: "铅笔硬度" },
  adhesion: { en: "Adhesion tier", zh: "粘力档" },
  "data-note": { en: "Data note", zh: "数据说明" },
  function: { en: "Function", zh: "功能" },
};

export function readableFieldLabel(id: string, locale: string): string {
  const f = FIELD_FALLBACK[id];
  if (f) return locale === "zh" ? f.zh : f.en;
  return id.replace(/-/g, " ").replace(/^\w/, (m) => m.toUpperCase());
}

export interface SelectionRow {
  code: string;
  name: string;
  series: string;
  seriesCode: string;
  adhesive: string;
  peel: string;
  temp: string;
  thickness: string;
  width: string;
  applications: string;
  search: string;
}

function specOf(m: ProductModel, ids: string[], loc: Locale): string {
  for (const id of ids) {
    const row = (m.specs ?? []).find((s) => s.id === id);
    if (row) return (row.valueI18n && pickI18n(row.valueI18n, loc)) || row.value || "";
  }
  return "";
}

/** 选型矩阵：从在产目录直接读取规格字段，不做推荐算法 */
export function getSelectionRows(locale = "en"): SelectionRow[] {
  const loc = normalize(locale);
  return active()
    .filter((r) => Boolean(r.model.code))
    .map((r) => {
      const m = r.model;
      const name = pickI18n(m.name, loc);
      const series = pickI18n(
        productSeries.find((s) => (s.code || s.id) === r.seriesCode)?.name,
        loc
      ) || r.seriesName;
      const applications = pickI18nList(m.applications, loc).join(" · ");
      // 列与字段一一对应：不同语义的规格字段不混用（避免把粘力档当胶系、初粘当剥离力）
      const adhesive = specOf(m, ["adhesive"], loc);
      const peel = specOf(m, ["peel"], loc);
      const temp = specOf(m, ["temp"], loc);
      const thickness = specOf(m, ["thickness"], loc);
      const width = specOf(m, ["width", "width-range"], loc);
      return {
        code: m.code as string,
        name,
        series,
        seriesCode: r.seriesCode,
        adhesive,
        peel,
        temp,
        thickness,
        width,
        applications,
        search: `${m.code} ${name} ${series} ${adhesive} ${applications}`.toLowerCase(),
      };
    })
    .sort((a, b) => a.code.localeCompare(b.code));
}

/** 选型矩阵的系列 / 胶系筛选项（从真实数据推导） */
export function getSelectionFilters(locale = "en"): {
  series: { code: string; name: string }[];
  adhesive: string[];
} {
  const rows = getSelectionRows(locale);
  const seriesMap = new Map<string, string>();
  const adhesives = new Set<string>();
  for (const r of rows) {
    if (!seriesMap.has(r.seriesCode)) seriesMap.set(r.seriesCode, r.series);
    if (r.adhesive && r.adhesive !== "—") adhesives.add(r.adhesive);
  }
  return {
    series: [...seriesMap.entries()].map(([code, name]) => ({ code, name })),
    adhesive: [...adhesives].sort(),
  };
}

/** 工况提交模板（按字典字段生成，保证字段与字典一致） */
export function conditionTemplate(c: LabCopy): string {
  const lines = [
    "GDY-SP Condition Record (anonymised) | GDY-SP-F v1.0",
    "Case code: CASE-ANON-____  (no customer or project names)",
    ...c.fields.map((f) => `${f.code} ${f.name}: `),
    "Candidate model(s): ",
    "Method ID(s) used: ",
    "Conclusion & deviation: ",
  ];
  return lines.join("\n");
}

/** 数据集记录数（按数据集 statKey 从实时统计取值） */
export function datasetStat(c: LabCopy, key: LabStatKey, stats: LabStats): string {
  return `${stats[key]} ${c.datasets.find((d) => d.statKey === key)?.statSuffix ?? ""}`.trim();
}
