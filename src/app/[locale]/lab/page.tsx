import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/CtaSection";
import {
  ArrowRight,
  BookOpen,
  Boxes,
  ClipboardList,
  Database,
  FileCheck2,
  FlaskConical,
  GitBranch,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { labFor, LAB_VERSION, LAB_UPDATED } from "@/data/lab";
import { getLabStats, getSpecFieldCoverage, readableFieldLabel } from "@/lib/lab";
import { pageAlternates, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import type { LabStatKey } from "@/lib/lab";

const ICONS = [Boxes, Database, ClipboardList, FlaskConical];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = labFor(locale);
  return {
    title: c.meta.home.title,
    description: c.meta.home.description,
    alternates: pageAlternates(locale, "/lab"),
  };
}

export default async function LabHomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = labFor(locale);
  const stats = getLabStats(locale);
  const coverage = getSpecFieldCoverage(locale).slice(0, 10);
  const path = `/${locale}/lab`;
  const statOrder: LabStatKey[] = ["models", "series", "specRows", "specFields", "industries", "terms", "methods", "fields", "news"];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: `${SITE_URL}/${locale}` },
          { name: c.brand, url: `${SITE_URL}${path}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${SITE_URL}${path}#collection`,
          name: c.meta.home.title,
          description: c.meta.home.description,
          inLanguage: locale,
          dateModified: LAB_UPDATED,
          publisher: { "@id": `${SITE_URL}/#organization` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: c.datasets.map((d, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Dataset",
                "@id": `${SITE_URL}${path}#${d.id}`,
                name: d.title,
                identifier: d.id,
                description: d.desc,
                url: `${SITE_URL}/${locale}${d.href}`,
                license: "https://creativecommons.org/licenses/by/4.0/",
                creator: { "@id": `${SITE_URL}/#organization` },
              },
            })),
          },
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hero-grid opacity-60" />
        <div className="container-x relative py-14 sm:py-20">
          <Reveal>
            <div className="max-w-4xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-brand-3">
                <Sparkles className="h-3.5 w-3.5" />
                {c.home.badge}
              </span>
              <h1 className="mt-5 whitespace-pre-line text-3xl font-bold leading-tight text-ink sm:text-5xl">
                {c.home.title}
              </h1>
              <p className="mt-4 text-base font-semibold text-brand-3 sm:text-lg">{c.home.subtitle}</p>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{c.home.intro}</p>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/lab/methods" className="btn-primary">
                {c.nav.methods} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
              <Link href="/lab/data" className="btn-ghost">
                {c.nav.data}
              </Link>
              <div className="ml-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                <span className="font-mono">{c.versionLabel} v{LAB_VERSION}</span>
                <span>{c.updatedLabel} {LAB_UPDATED}</span>
                <span className="font-mono">GDY-SP-M / F / D / S / C</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container-x pb-10">
        {/* 四项资产 */}
        <section className="mt-12">
          <Reveal>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
              <BookOpen className="h-6 w-6 text-brand-2" />
              {c.home.pillarsTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{c.home.pillarsIntro}</p>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.pillars.map((p, i) => {
              const Icon = ICONS[i];
              const stat = stats[p.metric as LabStatKey];
              return (
                <Reveal key={p.id} delay={i * 0.05}>
                  <Link href={p.href} className="glass glass-hover block h-full rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <Icon className="h-6 w-6 text-brand-2" />
                      <span className="font-mono text-[11px] text-muted">{p.id}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-ink">{p.title}</h3>
                    <p className="mt-2 min-h-[4.5rem] text-sm leading-relaxed text-muted">{p.desc}</p>
                    <div className="mt-4 border-t border-ink/10 pt-3 text-sm font-semibold text-brand-3">
                      {stat} <span className="text-xs font-normal text-muted">{p.metricLabel}</span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* 立口径原则 */}
        <section className="mt-14">
          <Reveal>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
              <GitBranch className="h-6 w-6 text-brand-2" />
              {c.home.principlesTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{c.home.principlesIntro}</p>
          </Reveal>
          <ol className="mt-6 grid gap-3 lg:grid-cols-5">
            {c.principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.04}>
                <li className="glass h-full rounded-2xl p-5">
                  <span className="font-mono text-xs font-bold text-brand-2">0{i + 1}</span>
                  <h3 className="mt-2 text-sm font-bold text-ink">{p.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{p.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </section>

        {/* 实时数据 */}
        <section className="mt-14">
          <Reveal>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
              <Database className="h-6 w-6 text-brand-2" />
              {c.home.dataTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{c.home.dataIntro}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {statOrder.map((key) => (
                <div key={key} className="glass rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-brand-3">{stats[key]}</div>
                  <div className="mt-1 text-xs text-muted">{c.data.statLabels[key]}</div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-4 glass rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-ink">{c.data.distTitle}</h3>
                <Link href="/lab/data" className="text-xs font-semibold text-brand-2 hover:opacity-80">
                  {c.nav.data} →
                </Link>
              </div>
              <p className="mt-1 text-xs text-muted">{c.data.distIntro}</p>
              <div className="mt-5 space-y-2.5">
                {coverage.map((row) => (
                  <div key={row.id} className="grid grid-cols-[minmax(110px,1fr)_3fr_auto] items-center gap-3">
                    <span className="truncate text-xs text-ink/80" title={row.id}>
                      {readableFieldLabel(row.id, locale)} <span className="font-mono text-[10px] text-muted">/{row.id}</span>
                    </span>
                    <div className="h-2.5 overflow-hidden rounded-full bg-ink/[0.06]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-2 to-brand-3"
                        style={{ width: `${Math.max(4, row.ratio)}%` }}
                      />
                    </div>
                    <span className="w-20 text-right font-mono text-[11px] text-muted">
                      {row.count} · {row.ratio}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* 路线图 */}
        <section className="mt-14">
          <Reveal>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
              <ShieldCheck className="h-6 w-6 text-brand-2" />
              {c.home.roadmapTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{c.home.roadmapIntro}</p>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.roadmap.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.04}>
                <div className="glass h-full rounded-2xl p-5">
                  <div className="flex items-center justify-between gap-2">
                    <FileCheck2 className="h-5 w-5 text-brand-2" />
                    <span className="rounded-full border border-amber-500/30 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                      {c.home.roadmapStatus}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-ink">{r.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-4 rounded-xl border border-ink/10 bg-white/60 p-4 text-xs leading-relaxed text-muted">
              {c.home.roadmapNote}
            </p>
          </Reveal>
        </section>

        {/* 引用与勘误 */}
        <section className="mt-14">
          <Reveal>
            <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-10">
              <div className="pointer-events-none absolute -top-16 end-0 h-56 w-56 rounded-full bg-brand/20 blur-[90px]" />
              <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr]">
                <div>
                  <Quote className="h-6 w-6 text-brand-2" />
                  <h2 className="mt-3 text-xl font-bold text-ink">{c.home.citationTitle}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.home.citationIntro}</p>
                  <code className="mt-4 block overflow-x-auto rounded-xl border border-ink/10 bg-white/80 p-4 font-mono text-xs text-brand-3">
                    {c.home.citationFormat}
                  </code>
                  <p className="mt-3 text-xs leading-relaxed text-muted">{c.home.citationNote}</p>
                </div>
                <div className="rounded-2xl bg-ink/85 p-6 text-white">
                  <h3 className="text-lg font-bold">{c.home.contributeTitle}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{c.home.contributeDesc}</p>
                  <Link href="/contact" className="btn-primary mt-5">
                    {c.home.contributeButton} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 口径声明 */}
        <Reveal>
          <div className="mt-10 rounded-2xl border border-ink/10 bg-white/60 p-5">
            <h3 className="text-sm font-bold text-ink">{c.common.disclaimerTitle}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">{c.common.disclaimer}</p>
            <p className="mt-2 text-xs text-muted">{c.langNote}</p>
            <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-brand-2">
              <Link href="/lab/methods" className="hover:opacity-80">{c.nav.methods} →</Link>
              <Link href="/lab/conditions" className="hover:opacity-80">{c.nav.conditions} →</Link>
              <Link href="/lab/selection" className="hover:opacity-80">{c.nav.selection} →</Link>
            </div>
          </div>
        </Reveal>
      </div>

      <CtaSection />
    </>
  );
}
