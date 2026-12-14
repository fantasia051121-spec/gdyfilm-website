import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  getAllTopics, getTopicBySlug, getTopicSlugs, getTermsBySlug,
  topicName, topicLead, topicFact, topicBody, topicSeo,
} from "@/lib/geo-topics";
import { topicsDict } from "@/lib/topics-i18n";
import { pageAlternates, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { locales } from "@/i18n/routing";
import JsonLd from "@/components/JsonLd";
import RichText from "@/components/RichText";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/CtaSection";
import { ArrowRight, ArrowLeft } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const t = getTopicBySlug(slug);
  if (!t) return {};
  const seo = topicSeo(t, locale);
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: pageAlternates(locale, `/topics/${slug}`),
  };
}

export default async function TopicDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const t = getTopicBySlug(slug);
  if (!t) notFound();
  setRequestLocale(locale);

  const d = topicsDict(locale);
  const seo = topicSeo(t, locale);
  const body = topicBody(t, locale);
  const terms = getTermsBySlug(slug);
  const all = getAllTopics();
  const sameTier = all.filter((x) => x.slug !== slug && x.priority === t.priority);
  const others = all.filter((x) => x.slug !== slug && x.priority !== t.priority);
  const relatedTopics = [...sameTier, ...others].slice(0, 3);
  const url = `${SITE_URL}/${locale}/topics/${slug}`;

  const techLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${url}#article`,
    headline: seo.h1,
    description: seo.description,
    inLanguage: locale,
    url,
    isPartOf: { "@id": `${SITE_URL}/${locale}/topics#collection` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@type": "Thing", name: seo.h1 },
    keywords: t.terms.join(", "),
    mentions: terms.slice(0, 30).map((x) => ({ "@type": "Thing", name: x.display })),
  };

  return (
    <div className="pt-16">
      <JsonLd data={techLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: `${SITE_URL}/${locale}` },
          { name: d.hubTitle, url: `${SITE_URL}/${locale}/topics` },
          { name: seo.h1, url },
        ])}
      />

      <section className="py-14 sm:py-16">
        <div className="container-x max-w-4xl">
          <Link href="/topics" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
            <ArrowLeft className="h-4 w-4" /> {d.back}
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="inline-flex rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand">
              {t.id} · {t.priority}
            </span>
            <span className="rounded-full border border-ink/10 px-2.5 py-1 text-xs text-muted">
              {d.intent}: {t.intent}
            </span>
            <span className="rounded-full border border-ink/10 px-2.5 py-1 text-xs text-muted">
              {t.termCount} {d.termsUnit}
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-ink sm:text-4xl">{seo.h1}</h1>
          <p className="mt-3 text-muted">{topicLead(t, locale)}</p>

          <div className="mt-10 space-y-5 text-[1.05rem] leading-relaxed text-ink/90">
            {body.map((para, i) => (
              <p key={i}><RichText text={para} /></p>
            ))}
          </div>

          {/* 术语索引：词表只出现在这里，不进正文，避免关键词堆砌 */}
          <Reveal className="mt-12">
            <h2 className="text-xl font-bold text-ink">{d.termIndex}</h2>
            <p className="mt-2 text-sm text-muted">{d.termIndexNote}</p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-ink/10">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead className="bg-surface text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th className="px-4 py-3 font-semibold">{d.rawCol}</th>
                    <th className="px-4 py-3 font-semibold">{d.normCol}</th>
                    <th className="px-4 py-3 font-semibold">{d.langCol}</th>
                  </tr>
                </thead>
                <tbody>
                  {terms.map((x) => (
                    <tr key={x.raw} className="border-t border-ink/10">
                      <td className="px-4 py-2.5 font-mono text-xs text-brand">{x.raw}</td>
                      <td className="px-4 py-2.5 text-ink">{x.display}</td>
                      <td className="px-4 py-2.5 text-xs uppercase text-muted">{x.lang}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* Spoke 内链：主题页 → 工具/参数/转化页 */}
          <div className="mt-10">
            <h2 className="text-xl font-bold text-ink">{d.tools}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {t.related.map((p) => (
                <Link key={p} href={p} className="group rounded-xl border border-ink/10 bg-surface p-4 text-sm font-semibold text-brand hover:border-brand/40">
                  {d.linkLabels[p] || p} <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
                  <span className="mt-1 block text-xs font-normal text-muted">{p}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {relatedTopics.length > 0 && (
        <section className="pb-16">
          <div className="container-x max-w-4xl">
            <h2 className="text-xl font-bold text-ink">{d.related}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {relatedTopics.map((x) => (
                <Link key={x.slug} href={x.landing} className="group rounded-2xl border border-ink/10 bg-surface p-5 transition hover:border-brand/40">
                  <span className="text-xs font-semibold text-brand">{x.id} · {x.priority}</span>
                  <h3 className="mt-2 text-sm font-semibold leading-snug text-ink group-hover:text-brand">{topicName(x, locale)}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">{topicLead(x, locale)}</p>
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
  return locales.flatMap((locale) => getTopicSlugs().map((slug) => ({ locale, slug })));
}
