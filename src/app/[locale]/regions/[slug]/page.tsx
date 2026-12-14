import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  getAllRegions, getRegionBySlug, getRegionSlugs, regionName, regionLead,
  regionBody, regionSeo, regionAudience, regionTermDisplay, regionAreaServedLd,
  REGION_RELATED, regionLinkLabels,
} from "@/lib/geo-regions";
import { regionsDict } from "@/lib/regions-i18n";
import { pageAlternates, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { site } from "@/lib/site";
import { locales } from "@/i18n/routing";
import JsonLd from "@/components/JsonLd";
import RichText from "@/components/RichText";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/CtaSection";
import { ArrowRight, ArrowLeft, Globe2 } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const r = getRegionBySlug(slug);
  if (!r) return {};
  const seo = regionSeo(r, locale);
  return {
    title: seo.title, description: seo.description, keywords: seo.keywords,
    alternates: pageAlternates(locale, `/regions/${slug}`),
  };
}

export default async function RegionDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const r = getRegionBySlug(slug);
  if (!r) notFound();
  setRequestLocale(locale);

  const d = regionsDict(locale);
  const seo = regionSeo(r, locale);
  const body = regionBody(r, locale);
  const labels = regionLinkLabels(locale);
  const url = `${SITE_URL}/${locale}/regions/${slug}`;
  const relatedRegions = getAllRegions().filter((x) => x.slug !== slug).slice(0, 3);

  const techLd = {
    "@context": "https://schema.org", "@type": "TechArticle",
    "@id": `${url}#article`,
    headline: seo.h1, description: seo.description, inLanguage: locale, url,
    isPartOf: { "@id": `${SITE_URL}/${locale}/regions#collection` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@type": "Place", name: regionName(r, locale) },
    keywords: r.terms.map((t) => regionTermDisplay(t.term)).join(", "),
    mentions: r.terms.map((t) => ({ "@type": "Thing", name: regionTermDisplay(t.term) })),
  };
  // Service 描述「服务覆盖区域」，provider 是唯一公开主体，不虚构本地实体
  const serviceLd = {
    "@context": "https://schema.org", "@type": "Service",
    "@id": `${url}#service`,
    name: `${regionLead(r, locale)} — protective film supply`,
    serviceType: "Protective film supply and technical documentation",
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: regionAreaServedLd(r, locale),
    availableLanguage: locales,
    url,
  };

  return (
    <div className="pt-16">
      <JsonLd data={techLd} />
      <JsonLd data={serviceLd} />
      <JsonLd data={breadcrumbJsonLd([
        { name: "Home", url: `${SITE_URL}/${locale}` },
        { name: d.hubTitle, url: `${SITE_URL}/${locale}/regions` },
        { name: seo.h1, url },
      ])} />

      <section className="py-14 sm:py-16">
        <div className="container-x max-w-4xl">
          <Link href="/regions" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
            <ArrowLeft className="h-4 w-4" /> {d.back}
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">
              <Globe2 className="h-3 w-3" /> {r.id}
            </span>
            <span className="rounded-full border border-ink/10 px-2.5 py-1 text-xs text-muted">{d.country}: {r.countryCode || regionName(r, locale)}</span>
            <span className="rounded-full border border-ink/10 px-2.5 py-1 text-xs text-muted">{d.edition}: {r.localeHint.toUpperCase()}</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">{seo.h1}</h1>
          <p className="mt-3 text-muted">{regionLead(r, locale)}</p>

          <div className="mt-10 space-y-5 text-[1.05rem] leading-relaxed text-ink/90">
            {body.map((para, i) => <p key={i}><RichText text={para} /></p>)}
          </div>

          <Reveal className="mt-12">
            <h2 className="text-xl font-bold text-ink">{d.audienceTitle}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {regionAudience(r, locale).map((a) => (
                <span key={a} className="rounded-full border border-brand/20 bg-brand/5 px-3 py-1.5 text-sm text-ink">{a}</span>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <h2 className="text-xl font-bold text-ink">{d.termIndex}</h2>
            <p className="mt-2 text-sm text-muted">{d.termIndexNote}</p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-ink/10">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-surface text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th className="px-4 py-3 font-semibold">{d.rawCol}</th>
                    <th className="px-4 py-3 font-semibold">{d.normCol}</th>
                    <th className="px-4 py-3 font-semibold">{d.derivedCol}</th>
                  </tr>
                </thead>
                <tbody>
                  {r.terms.map((t) => (
                    <tr key={t.term} className="border-t border-ink/10">
                      <td className="px-4 py-2.5 font-mono text-xs text-brand">{t.term}</td>
                      <td className="px-4 py-2.5 text-ink">{regionTermDisplay(t.term)}</td>
                      <td className="px-4 py-2.5 text-xs text-muted">{t.derived ? "✓" : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* NAP 统一：值全部来自 content/company.json，源码不硬编码联系方式 */}
          <div className="mt-10 rounded-2xl border border-brand/20 bg-brand/5 p-5">
            <h2 className="text-sm font-semibold text-ink">{d.napTitle}</h2>
            <p className="mt-2 text-sm text-ink">{site.company.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{d.napNote}</p>
            <p className="mt-2 text-xs text-muted">{site.contact.website}</p>
            <Link href="/contact" className="mt-3 inline-flex text-xs font-semibold text-brand">/contact →</Link>
          </div>

          <div className="mt-10">
            <h2 className="text-xl font-bold text-ink">{d.tools}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {REGION_RELATED.map((p) => (
                <Link key={p} href={p} className="group rounded-xl border border-ink/10 bg-surface p-4 text-sm font-semibold text-brand hover:border-brand/40">
                  {labels[p] || p} <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
                  <span className="mt-1 block text-xs font-normal text-muted">{p}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {relatedRegions.length > 0 && (
        <section className="pb-16">
          <div className="container-x max-w-4xl">
            <h2 className="text-xl font-bold text-ink">{d.back}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {relatedRegions.map((x) => (
                <Link key={x.slug} href={x.landing} className="group rounded-2xl border border-ink/10 bg-surface p-5 transition hover:border-brand/40">
                  <span className="text-xs font-semibold text-brand">{x.id} · {x.localeHint.toUpperCase()}</span>
                  <h3 className="mt-2 text-sm font-semibold text-ink group-hover:text-brand">{regionName(x, locale)}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">{regionLead(x, locale)}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaSection />
    </div>
  );
}

export function generateStaticParams() {
  return locales.flatMap((locale) => getRegionSlugs().map((slug) => ({ locale, slug })));
}
