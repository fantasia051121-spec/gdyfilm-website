import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getProductSeries, getModelCount } from "@/lib/products";
import { getRouteSeo, seoTitleDescription } from "@/lib/seo-meta";
import { pageAlternates, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { locales } from "@/i18n/routing";
import { selectorDict } from "@/lib/selector-i18n";
import { docsDict } from "@/lib/docs-i18n";
import { topicsDict } from "@/lib/topics-i18n";
import { regionsDict } from "@/lib/regions-i18n";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/CtaSection";
import {
  ArrowRight,
  Filter,
  FileText,
  Layers3,
  MapPin,
  Beaker,
  Package,
} from "lucide-react";

/**
 * 产品参数索引 Hub（关键词 A 组主落地页）。
 * 此前 seo-meta.json、SEO_ROUTES、geo-regions/topics 内链都指向 /products，
 * 但页面本身缺失（404），导致 P0 核心词无落地页且区域页存在死链。
 *
 * 与 /services 的「完整产品目录（图片卡片）」刻意区分：
 * 本页是工程师查证用的规格矩阵（按系列列出型号与公开参数），
 * 两页 title/H1/内容形态/搜索意图不同，避免关键词自相残杀。
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const s = seoTitleDescription("/products", locale);
  const t = await getTranslations({ locale, namespace: "products" });
  return {
    title: s.title || t("pageTitle"),
    description: s.description || t("pageSubtitle"),
    keywords: s.keywords,
    alternates: pageAlternates(locale, "/products"),
  };
}

export default async function ProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("products");
  const h1 = getRouteSeo("/products", locale).h1 || t("pageTitle");
  const series = getProductSeries(locale);
  const modelCount = getModelCount();

  // 工具型内链枢纽：参数索引 → 选型器 / 文档 / 主题 / 区域
  const hubs = [
    { href: "/selector", label: selectorDict(locale).navLabel, Icon: Filter },
    { href: "/docs", label: docsDict(locale).navLabel, Icon: FileText },
    { href: "/topics", label: topicsDict(locale).navLabel, Icon: Layers3 },
    { href: "/regions", label: regionsDict(locale).navLabel, Icon: MapPin },
  ];

  const itemList = series.flatMap((s) =>
    s.models
      .filter((m) => Boolean(m.code))
      .map((m) => `${SITE_URL}/${locale}/products/${m.code}`)
  );

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/${locale}/products#collection`,
    name: h1,
    description: t("pageSubtitle"),
    inLanguage: locale,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: itemList.length,
      itemListElement: itemList.map((url, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url,
      })),
    },
  };

  return (
    <div className="pt-16">
      <JsonLd data={collectionLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: `${SITE_URL}/${locale}` },
          { name: h1, url: `${SITE_URL}/${locale}/products` },
        ])}
      />

      <section className="py-14 sm:py-20">
        <div className="container-x">
          <Reveal>
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-sm font-semibold text-brand">
                <Package className="h-4 w-4" />
                {t("specs")}
              </span>
              <h1 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">{h1}</h1>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{t("pageSubtitle")}</p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full glass px-4 py-2 font-semibold text-ink/80">
                  {modelCount} {t("modelsCount")}
                </span>
                <span className="rounded-full glass px-4 py-2 text-ink/70">
                  {series.length} {t("jumpTo")}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {hubs.map(({ href, label, Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group rounded-2xl border border-ink/10 bg-surface p-5 transition hover:border-brand/40"
                >
                  <Icon className="h-5 w-5 text-brand" />
                  <div className="mt-3 font-semibold text-ink group-hover:text-brand">{label}</div>
                  <div className="mt-1 text-xs text-muted">{href}</div>
                </Link>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <Link href="/quality" className="inline-flex items-center gap-1.5 rounded-lg border border-ink/15 px-3 py-2 text-ink/80 transition hover:border-brand/40 hover:text-brand">
                <Beaker className="h-4 w-4" /> /quality
              </Link>
              <Link href="/services" className="inline-flex items-center gap-1.5 rounded-lg border border-ink/15 px-3 py-2 text-ink/80 transition hover:border-brand/40 hover:text-brand">
                {t("pageTitle")} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </Link>
              <Link href="/free-sample" className="inline-flex items-center gap-1.5 rounded-lg border border-ink/15 px-3 py-2 text-ink/80 transition hover:border-brand/40 hover:text-brand">
                {t("requestSample")} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </Reveal>

          {/* 系列导航：同页锚点，不产生自相竞争的重复 URL */}
          <Reveal className="mt-12">
            <div className="rounded-2xl border border-ink/10 bg-surface/60 p-5">
              <div className="text-sm font-semibold text-ink">{t("jumpTo")}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {series.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="rounded-full border border-ink/15 bg-white/70 px-3 py-1.5 text-xs font-medium text-ink/80 transition hover:border-brand/40 hover:text-brand"
                  >
                    {s.name} · {s.count}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 规格矩阵：每行一个可索引型号页，参数取自公开产品目录，不编造检测数值 */}
          <div className="mt-14 space-y-14">
            {series.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24">
                <Reveal>
                  <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/10 pb-5">
                    <div className="max-w-3xl">
                      <h2 className="text-2xl font-bold text-ink">{s.name}</h2>
                      {s.intro && <p className="mt-2 text-sm leading-relaxed text-muted">{s.intro}</p>}
                      {s.seoIntro && (
                        <p className="mt-2 text-sm leading-relaxed text-muted/90">{s.seoIntro}</p>
                      )}
                    </div>
                    <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                      {s.count} {t("modelsCount")}
                    </span>
                  </div>
                </Reveal>

                <div className="mt-5 overflow-x-auto rounded-2xl border border-ink/10">
                  <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                    <thead className="bg-ink/[0.04] text-xs uppercase tracking-wide text-muted">
                      <tr>
                        <th className="px-4 py-3 font-semibold">GDY</th>
                        <th className="px-4 py-3 font-semibold">{t("modelsCount")}</th>
                        <th className="px-4 py-3 font-semibold" colSpan={2}>{t("specs")}</th>
                        <th className="px-4 py-3 font-semibold" />
                      </tr>
                    </thead>
                    <tbody>
                      {s.models.map((m) => (
                        <tr key={m.id} className="border-t border-ink/10 transition hover:bg-brand/[0.03]">
                          <td className="whitespace-nowrap px-4 py-3 align-top">
                            <Link href={`/products/${m.code}`} className="font-mono text-xs font-semibold text-brand hover:underline">
                              {m.code}
                            </Link>
                          </td>
                          <td className="px-4 py-3 align-top">
                            <div className="font-medium leading-snug text-ink">{m.name}</div>
                            {m.tagline && <div className="mt-0.5 text-xs text-muted">{m.tagline}</div>}
                          </td>
                          {m.specs.slice(0, 2).map((row) => (
                            <td key={row.id} className="whitespace-nowrap px-4 py-3 align-top text-xs text-muted">
                              <span className="block text-[11px] text-muted/70">{row.label}</span>
                              <span className="font-medium text-ink/80">
                                {row.value}{row.unit ? ` ${row.unit}` : ""}
                              </span>
                            </td>
                          ))}
                          {Array.from({ length: Math.max(0, 2 - Math.min(m.specs.length, 2)) }).map((_, i) => (
                            <td key={`pad-${i}`} className="px-4 py-3" />
                          ))}
                          <td className="whitespace-nowrap px-4 py-3 align-top text-right">
                            <Link href={`/products/${m.code}`} className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline">
                              {t("viewDetails")} <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-ink/10 bg-surface/60 p-5 text-sm leading-relaxed text-muted">
            {t("note")}
          </div>
        </div>
      </section>
      <CtaSection />
    </div>
  );
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
