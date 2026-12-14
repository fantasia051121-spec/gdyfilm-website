import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getAllDocs, DOC_TYPES, pick, type DocType } from "@/lib/docs";
import { docsDict, docTypeLabel } from "@/lib/docs-i18n";
import { getRouteSeo, seoTitleDescription } from "@/lib/seo-meta";
import { pageAlternates, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { locales, type Locale } from "@/i18n/routing";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/CtaSection";
import { FileText, ArrowRight, Beaker, Layers3, Filter } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const s = seoTitleDescription("/docs", locale);
  const d = docsDict(locale);
  return {
    title: s.title || d.title,
    description: s.description || d.subtitle,
    keywords: s.keywords,
    alternates: pageAlternates(locale, "/docs"),
  };
}

export default async function DocsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const d = docsDict(locale);
  const h1 = getRouteSeo("/docs", locale).h1 || d.title;
  const all = getAllDocs();

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/${locale}/docs#collection`,
    name: h1,
    description: d.subtitle,
    inLanguage: locale,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    hasPart: all.map((doc) => ({
      "@type": "TechArticle",
      headline: String(pick(doc.title, locale as Locale)),
      url: `${SITE_URL}/${locale}/docs/${doc.slug}`,
      datePublished: doc.date,
    })),
  };

  return (
    <div className="pt-16">
      <JsonLd data={collectionLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: `${SITE_URL}/${locale}` },
          { name: h1, url: `${SITE_URL}/${locale}/docs` },
        ])}
      />

      <section className="py-14 sm:py-20">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-sm font-semibold text-brand">
                <FileText className="h-4 w-4" />
                {d.navLabel}
              </span>
              <h1 className="mt-4 text-3xl font-bold text-ink sm:text-4xl">{h1}</h1>
              <p className="mt-3 text-muted">{d.subtitle}</p>
            </div>
          </Reveal>

          {/* 工具型内链枢纽：文档中心 → 选型器 / 品质测试 / 免费样品 */}
          <Reveal className="mt-10">
            <div className="grid gap-4 sm:grid-cols-3">
              <Link href="/selector" className="group rounded-2xl border border-ink/10 bg-surface p-5 transition hover:border-brand/40">
                <Filter className="h-5 w-5 text-brand" />
                <div className="mt-3 font-semibold text-ink group-hover:text-brand">{d.selectorCta}</div>
                <div className="mt-1 text-xs text-muted">/selector</div>
              </Link>
              <Link href="/quality" className="group rounded-2xl border border-ink/10 bg-surface p-5 transition hover:border-brand/40">
                <Beaker className="h-5 w-5 text-brand" />
                <div className="mt-3 font-semibold text-ink group-hover:text-brand">{d.qualityCta}</div>
                <div className="mt-1 text-xs text-muted">/quality</div>
              </Link>
              <Link href="/free-sample" className="group rounded-2xl border border-ink/10 bg-surface p-5 transition hover:border-brand/40">
                <Layers3 className="h-5 w-5 text-brand" />
                <div className="mt-3 font-semibold text-ink group-hover:text-brand">{d.sampleCta}</div>
                <div className="mt-1 text-xs text-muted">/free-sample</div>
              </Link>
            </div>
          </Reveal>

          {all.length === 0 ? (
            <p className="mt-12 text-center text-sm text-muted">{d.empty}</p>
          ) : (
            <div className="mt-14 space-y-12">
              {DOC_TYPES.map((type: DocType) => {
                const items = all.filter((x) => x.type === type);
                if (!items.length) return null;
                return (
                  <section key={type}>
                    <h2 className="text-xl font-bold text-ink">{d.groupTitles[type]}</h2>
                    <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((doc) => (
                        <Link
                          key={doc.slug}
                          href={`/docs/${doc.slug}`}
                          className="group flex flex-col rounded-2xl border border-ink/10 bg-surface p-5 transition hover:border-brand/40 hover:shadow-md"
                        >
                          <span className="inline-flex w-fit rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">
                            {docTypeLabel(locale, doc.type)}
                          </span>
                          <h3 className="mt-3 text-base font-semibold leading-snug text-ink group-hover:text-brand">
                            {String(pick(doc.title, locale as Locale))}
                          </h3>
                          <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
                            {String(pick(doc.excerpt, locale as Locale))}
                          </p>
                          <div className="mt-4 flex items-center justify-between text-xs text-muted">
                            <span>{d.updated} {doc.date}</span>
                            <span className="inline-flex items-center gap-1 font-semibold text-brand">
                              {d.readMore} <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          <div className="mt-12 rounded-2xl border border-ink/10 bg-surface/60 p-5 text-sm leading-relaxed text-muted">
            {d.specNote}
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
