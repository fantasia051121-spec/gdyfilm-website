import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getAllRegions, regionName, regionLead, regionAudience } from "@/lib/geo-regions";
import { regionsDict } from "@/lib/regions-i18n";
import { seoTitleDescription, getRouteSeo } from "@/lib/seo-meta";
import { pageAlternates, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { locales } from "@/i18n/routing";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/CtaSection";
import { Globe2, ArrowRight, MapPin } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const s = seoTitleDescription("/regions", locale);
  const d = regionsDict(locale);
  return {
    title: s.title || `${d.hubTitle} | GDY`,
    description: s.description || d.hubSubtitle,
    keywords: s.keywords,
    alternates: pageAlternates(locale, "/regions"),
  };
}

export default async function RegionsHubPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const d = regionsDict(locale);
  const h1 = getRouteSeo("/regions", locale).h1 || d.hubTitle;
  const regions = getAllRegions();

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/${locale}/regions#collection`,
    name: h1, description: d.hubSubtitle, inLanguage: locale,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    numberOfItems: regions.length,
    hasPart: regions.map((r) => ({
      "@type": "TechArticle",
      headline: `${regionName(r, locale)} | ${regionLead(r, locale)}`,
      url: `${SITE_URL}/${locale}${r.landing}`,
      inLanguage: r.localeHint,
    })),
  };
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    "@id": `${SITE_URL}/${locale}/regions#faq`, inLanguage: locale,
    mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="pt-16">
      <JsonLd data={collectionLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", url: `${SITE_URL}/${locale}` },
        { name: h1, url: `${SITE_URL}/${locale}/regions` },
      ])} />

      <section className="py-14 sm:py-20">
        <div className="container-x">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-3 py-1 text-sm font-semibold text-brand">
                <Globe2 className="h-4 w-4" /> {d.navLabel}
              </span>
              <h1 className="mt-4 text-3xl font-bold text-ink sm:text-4xl">{h1}</h1>
              <p className="mt-3 text-muted">{d.hubSubtitle}</p>
              <p className="mt-2 text-xs text-muted">{regions.length} {d.navLabel} · 7 {d.edition}</p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {regions.map((r) => (
              <Link key={r.slug} href={r.landing} className="group flex flex-col rounded-2xl border border-ink/10 bg-surface p-5 transition hover:border-brand/40 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">
                    <MapPin className="h-3 w-3" /> {r.id}
                  </span>
                  <span className="text-xs text-muted">{r.countryCode || "—"} · {r.localeHint.toUpperCase()}</span>
                </div>
                <h2 className="mt-3 text-base font-semibold leading-snug text-ink group-hover:text-brand">{regionName(r, locale)}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{regionLead(r, locale)}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {regionAudience(r, locale).slice(0, 3).map((a) => (
                    <span key={a} className="rounded bg-surface/80 px-2 py-0.5 text-xs text-muted">{a}</span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-muted">
                  <span>{r.terms.length} {d.termIndex}</span>
                  <ArrowRight className="h-3.5 w-3.5 font-semibold text-brand" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-ink/10 bg-surface/60 p-5 text-sm leading-relaxed text-muted">
            {d.hubNote}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-brand/20 bg-brand/5 p-5">
              <h2 className="text-sm font-semibold text-ink">{d.napTitle}</h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">{d.napNote}</p>
              <Link href="/contact" className="mt-3 inline-flex text-xs font-semibold text-brand">/contact →</Link>
            </div>
            <div className="rounded-2xl border border-ink/10 bg-surface p-5">
              <h2 className="text-sm font-semibold text-ink">{d.termIndex}</h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">{d.termIndexNote}</p>
              <Link href="/topics" className="mt-3 inline-flex text-xs font-semibold text-brand">/topics →</Link>
            </div>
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
