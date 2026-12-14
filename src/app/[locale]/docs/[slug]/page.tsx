import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDocBySlug, getDocSlugs, getAllDocs, pick } from "@/lib/docs";
import { docsDict, docTypeLabel } from "@/lib/docs-i18n";
import { pageAlternates, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { locales, type Locale } from "@/i18n/routing";
import { asset } from "@/lib/asset";
import JsonLd from "@/components/JsonLd";
import RichText from "@/components/RichText";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/CtaSection";
import { CalendarDays, ArrowRight, FileText } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getDocSlugs().map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const doc = getDocBySlug(decodeURIComponent(slug));
  if (!doc) return {};
  return {
    title: String(pick(doc.title, locale as Locale)),
    description: String(pick(doc.excerpt, locale as Locale)),
    alternates: pageAlternates(locale, `/docs/${doc.slug}`),
    openGraph: { type: "article", publishedTime: doc.date },
  };
}

export default async function DocDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const doc = getDocBySlug(decodeURIComponent(slug));
  if (!doc) notFound();
  const d = docsDict(locale);
  const title = String(pick(doc.title, locale as Locale));
  const excerpt = String(pick(doc.excerpt, locale as Locale));
  const body = (doc.body[locale as Locale] || doc.body.en || []) as string[];
  const related = getAllDocs().filter((x) => x.slug !== doc.slug && x.type === doc.type).slice(0, 3);

  const techArticleLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${SITE_URL}/${locale}/docs/${doc.slug}#article`,
    headline: title,
    description: excerpt,
    datePublished: doc.date,
    inLanguage: locale,
    articleSection: docTypeLabel(locale, doc.type),
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: `${SITE_URL}/${locale}/docs/${doc.slug}`,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: ["protective film", "surface protection", "technical specification"],
  };

  return (
    <div className="pt-16">
      <JsonLd data={techArticleLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: `${SITE_URL}/${locale}` },
          { name: d.navLabel, url: `${SITE_URL}/${locale}/docs` },
          { name: title, url: `${SITE_URL}/${locale}/docs/${doc.slug}` },
        ])}
      />

      <article>
        <section className="py-12 sm:py-16">
          <div className="container-x max-w-4xl">
            <Reveal>
              <Link href="/docs" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline">
                ← {d.back}
              </Link>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                  <FileText className="h-3.5 w-3.5" />
                  {docTypeLabel(locale, doc.type)}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                  <CalendarDays className="h-4 w-4" />
                  {d.publishedOn} {doc.date}
                </span>
              </div>
              <h1 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">{title}</h1>
              <p className="mt-3 text-lg leading-relaxed text-muted">{excerpt}</p>
            </Reveal>
          </div>

          <Reveal className="container-x max-w-4xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(doc.cover || "/images/hero-factory.jpg")}
              alt={title}
              className="mt-6 w-full rounded-2xl object-cover shadow-lg"
            />
          </Reveal>

          <div className="container-x max-w-3xl">
            <div className="mt-10 space-y-5 text-[1.05rem] leading-relaxed text-ink/90">
              {body.map((para, i) =>
                /^\s*!\[[^\]]*\]\([^)\s]+\)\s*$/.test(para) ? (
                  <div key={i}><RichText text={para} /></div>
                ) : (
                  <p key={i}><RichText text={para} /></p>
                )
              )}
            </div>

            <div className="mt-10 rounded-2xl border border-ink/10 bg-surface/60 p-5 text-sm leading-relaxed text-muted">
              {d.specNote}
            </div>

            {/* 文档 → 工具/型号页内链 */}
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <Link href="/selector" className="rounded-xl border border-ink/10 bg-surface p-4 text-sm font-semibold text-brand hover:border-brand/40">
                {d.selectorCta} →
              </Link>
              <Link href="/quality" className="rounded-xl border border-ink/10 bg-surface p-4 text-sm font-semibold text-brand hover:border-brand/40">
                {d.qualityCta} →
              </Link>
              <Link href="/free-sample" className="rounded-xl border border-ink/10 bg-surface p-4 text-sm font-semibold text-brand hover:border-brand/40">
                {d.sampleCta} →
              </Link>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="pb-16">
            <div className="container-x max-w-4xl">
              <h2 className="text-xl font-bold text-ink">{d.related}</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {related.map((r) => (
                  <Link key={r.slug} href={`/docs/${r.slug}`} className="group rounded-xl border border-ink/10 bg-surface p-4 transition hover:border-brand/40">
                    <div className="text-sm font-semibold leading-snug text-ink group-hover:text-brand">
                      {String(pick(r.title, locale as Locale))}
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1 text-xs text-brand">
                      {d.readMore} <ArrowRight className="h-3 w-3" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </article>
      <CtaSection />
    </div>
  );
}
