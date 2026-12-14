import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getAllTopics, getGeoStats, topicName, topicLead } from "@/lib/geo-topics";
import { topicsDict } from "@/lib/topics-i18n";
import { seoTitleDescription, getRouteSeo } from "@/lib/seo-meta";
import { pageAlternates, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { locales, type Locale } from "@/i18n/routing";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/CtaSection";
import { ArrowRight, Layers3, Filter, Beaker } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const s = seoTitleDescription("/topics", locale);
  const d = topicsDict(locale);
  return {
    title: s.title || `${d.hubTitle} | GDY`,
    description: s.description || d.hubSubtitle,
    keywords: s.keywords,
    alternates: pageAlternates(locale, "/topics"),
  };
}

export default async function TopicsHubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const d = topicsDict(locale);
  const h1 = getRouteSeo("/topics", locale).h1 || d.hubTitle;
  const topics = getAllTopics();
  const stats = getGeoStats();

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/${locale}/topics#collection`,
    name: h1,
    description: d.hubSubtitle,
    inLanguage: locale,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    numberOfItems: topics.length,
    hasPart: topics.map((t) => ({
      "@type": "TechArticle",
      headline: topicName(t, locale),
      url: `${SITE_URL}/${locale}${t.landing}`,
      keywords: t.terms.join(", "),
    })),
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/${locale}/topics#faq`,
    inLanguage: locale,
    mainEntity: d.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="pt-16">
      <JsonLd data={collectionLd} />
      <JsonLd data={faqLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: `${SITE_URL}/${locale}` },
          { name: h1, url: `${SITE_URL}/${locale}/topics` },
        ])}
      />

      <section className="py-14 sm:py-20">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-sm font-semibold text-brand">
                <Layers3 className="h-4 w-4" />
                {d.navLabel}
              </span>
              <h1 className="mt-4 text-3xl font-bold text-ink sm:text-4xl">{h1}</h1>
              <p className="mt-3 text-muted">{d.hubSubtitle}</p>
              <p className="mt-2 text-xs text-muted">
                {stats.unique} {d.termsUnit} · {topics.length} {d.group} · {stats.byLang?.en || 0} EN / {stats.byLang?.th || 0} TH / {stats.byLang?.vi || 0} VI
              </p>
            </div>
          </Reveal>

          {/* Hub 一级内链：主题索引 → 选型器 / 文档 / 品质 */}
          <Reveal className="mt-10">
            <div className="grid gap-4 sm:grid-cols-3">
              <Link href="/selector" className="group rounded-2xl border border-ink/10 bg-surface p-5 transition hover:border-brand/40">
                <Filter className="h-5 w-5 text-brand" />
                <div className="mt-3 font-semibold text-ink group-hover:text-brand">{d.linkLabels["/selector"]}</div>
                <div className="mt-1 text-xs text-muted">/selector</div>
              </Link>
              <Link href="/docs" className="group rounded-2xl border border-ink/10 bg-surface p-5 transition hover:border-brand/40">
                <Layers3 className="h-5 w-5 text-brand" />
                <div className="mt-3 font-semibold text-ink group-hover:text-brand">{d.linkLabels["/docs"]}</div>
                <div className="mt-1 text-xs text-muted">/docs</div>
              </Link>
              <Link href="/quality" className="group rounded-2xl border border-ink/10 bg-surface p-5 transition hover:border-brand/40">
                <Beaker className="h-5 w-5 text-brand" />
                <div className="mt-3 font-semibold text-ink group-hover:text-brand">{d.linkLabels["/quality"]}</div>
                <div className="mt-1 text-xs text-muted">/quality</div>
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((t) => (
              <Link
                key={t.slug}
                href={t.landing}
                className="group flex flex-col rounded-2xl border border-ink/10 bg-surface p-5 transition hover:border-brand/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">
                    {t.id} · {t.priority}
                  </span>
                  <span className="text-xs text-muted">{t.termCount} {d.termsUnit}</span>
                </div>
                <h2 className="mt-3 text-base font-semibold leading-snug text-ink group-hover:text-brand">
                  {topicName(t, locale)}
                </h2>
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{topicLead(t, locale)}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-muted">
                  <span>{d.intent}: {t.intent}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-brand">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-ink/10 bg-surface/60 p-5 text-sm leading-relaxed text-muted">
            {d.hubNote}
          </div>

          <div className="mt-12">
            <h2 className="text-xl font-bold text-ink">{d.faqTitle}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {d.faq.map((f, i) => (
                <div key={i} className="rounded-2xl border border-ink/10 bg-surface p-5">
                  <h3 className="text-sm font-semibold text-ink">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
                </div>
              ))}
            </div>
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
