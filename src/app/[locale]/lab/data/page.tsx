import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/CtaSection";
import { ArrowUpRight, BarChart3, Database, Layers3 } from "lucide-react";
import { labFor, LAB_VERSION, LAB_UPDATED } from "@/data/lab";
import { getLabStats, getSpecFieldCoverage, readableFieldLabel } from "@/lib/lab";
import type { LabStatKey } from "@/lib/lab";
import { pageAlternates, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = labFor(locale);
  return {
    title: c.meta.data.title,
    description: c.meta.data.description,
    alternates: pageAlternates(locale, "/lab/data"),
  };
}

export default async function LabDataPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = labFor(locale);
  const stats = getLabStats(locale);
  const coverage = getSpecFieldCoverage(locale).slice(0, 18);
  const path = `/${locale}/lab/data`;
  const statOrder: LabStatKey[] = ["models", "series", "specRows", "specFields", "industries", "terms", "methods", "fields", "news"];

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: `${SITE_URL}/${locale}` },
          { name: c.brand, url: `${SITE_URL}/${locale}/lab` },
          { name: c.nav.data, url: `${SITE_URL}${path}` },
        ])}
      />
      {c.datasets.map((d) => (
        <JsonLd
          key={d.id}
          data={{
            "@context": "https://schema.org",
            "@type": "Dataset",
            "@id": `${SITE_URL}/${locale}/lab#${d.id}`,
            name: d.title,
            identifier: d.id,
            description: d.desc,
            url: `${SITE_URL}/${locale}${d.href}`,
            inLanguage: locale,
            version: LAB_VERSION,
            dateModified: LAB_UPDATED,
            variableMeasured: d.fields.split(" / "),
            creator: { "@id": `${SITE_URL}/#organization` },
            license: "https://creativecommons.org/licenses/by/4.0/",
            isAccessibleForFree: true,
          }}
        />
      ))}

      <div className="container-x py-12">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-2">{c.data.badge}</span>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-ink sm:text-4xl">{c.data.title}</h1>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted sm:text-base">{c.data.intro}</p>
        </Reveal>

        {/* 实时规模 */}
        <section className="mt-10">
          <Reveal>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
              <Database className="h-6 w-6 text-brand-2" /> {c.data.statsTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{c.data.statsIntro}</p>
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
        </section>

        {/* 数据集清单 */}
        <section className="mt-14">
          <Reveal>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
              <Layers3 className="h-6 w-6 text-brand-2" /> {c.data.badge}
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {c.datasets.map((d, i) => (
              <Reveal key={d.id} delay={Math.min(i * 0.04, 0.2)}>
                <div className="glass h-full rounded-2xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-bold text-brand-2">{d.id}</span>
                      <h3 className="mt-1.5 text-lg font-bold text-ink">{d.title}</h3>
                    </div>
                    <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand-3">
                      {stats[d.statKey]} {d.statSuffix}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{d.desc}</p>
                  <dl className="mt-4 space-y-2 text-xs">
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 font-semibold text-ink/70">{c.data.headers.name}</dt>
                      <dd className="font-mono text-muted">{d.fields}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-16 shrink-0 font-semibold text-ink/70">{c.updatedLabel}</dt>
                      <dd className="text-muted">{d.update}</dd>
                    </div>
                  </dl>
                  <Link href={d.href} className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-2 hover:opacity-80">
                    {c.common.viewDataset} <ArrowUpRight className="h-3.5 w-3.5 rtl:rotate-90" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 字段覆盖度 */}
        <section className="mt-14">
          <Reveal>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
              <BarChart3 className="h-6 w-6 text-brand-2" /> {c.data.distTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{c.data.distIntro}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-6 glass rounded-2xl p-6">
              <div className="space-y-2.5">
                {coverage.map((row) => (
                  <div key={row.id} className="grid grid-cols-[minmax(110px,1.2fr)_3fr_auto] items-center gap-3">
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
              <p className="mt-5 border-t border-ink/10 pt-4 font-mono text-[11px] text-muted">
                GDY-SP-D01 · {c.versionLabel} v{LAB_VERSION} · {c.updatedLabel} {LAB_UPDATED}
              </p>
            </div>
          </Reveal>
        </section>

        <Reveal>
          <div className="mt-10 rounded-2xl border border-ink/10 bg-white/60 p-5">
            <h3 className="text-sm font-bold text-ink">{c.common.disclaimerTitle}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">{c.common.disclaimer}</p>
          </div>
        </Reveal>
      </div>

      <CtaSection />
    </>
  );
}
