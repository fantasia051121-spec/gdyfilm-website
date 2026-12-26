import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/CtaSection";
import { ArrowUpRight, CalendarClock, CheckCircle2, Database, FileText } from "lucide-react";
import { labFor } from "@/data/lab";
import {
  UPDATES_DATE,
  UPDATES_VERSION,
  getSnapshotInfo,
  getUpdateLog,
  updatesFor,
} from "@/data/updates";
import { breadcrumbJsonLd, pageAlternates, SITE_URL } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const m = labFor(locale).meta.updates;
  return { title: m.title, description: m.description, alternates: pageAlternates(locale, "/lab/updates") };
}

export default async function UpdatesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = labFor(locale);
  const { copy: u, standards } = updatesFor(locale);
  const log = getUpdateLog(14);
  const snap = getSnapshotInfo();
  const path = `/${locale}/lab/updates`;
  const latest = log[0]?.date || UPDATES_DATE;
  const snapDay = snap?.generated_at?.slice(0, 10) || "";
  const staleDays = snapDay
    ? Math.max(0, Math.round((Date.parse(latest) - Date.parse(snapDay)) / 86400000))
    : null;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: `${SITE_URL}/${locale}` },
          { name: c.brand, url: `${SITE_URL}/${locale}/lab` },
          { name: u.badge, url: `${SITE_URL}${path}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${SITE_URL}${path}#updates`,
          name: u.title,
          description: u.intro,
          inLanguage: locale,
          url: `${SITE_URL}${path}`,
          dateModified: UPDATES_DATE,
          version: UPDATES_VERSION,
          isAccessibleForFree: true,
          hasPart: standards.map((s) => ({
            "@type": "TechArticle",
            "@id": `${SITE_URL}${path}#${s.id}`,
            identifier: s.id,
            name: s.title,
            description: s.desc,
          })),
        }}
      />

      <div className="container-x py-12">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-2">{u.badge}</span>
          <h1 className="mt-3 max-w-4xl text-3xl font-bold leading-tight text-ink sm:text-4xl">{u.title}</h1>
          <p className="mt-3 text-base font-medium text-muted">{u.subtitle}</p>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted sm:text-base">{u.intro}</p>
          <div className="mt-4 flex flex-wrap gap-3 font-mono text-[11px] text-muted">
            <span>GDY-DU · {u.versionLabel} v{UPDATES_VERSION}</span>
            <span>{u.updatedLabel} {UPDATES_DATE}</span>
            <span>{standards.length} standards</span>
            {log.length > 0 && (
              <span>{u.scoreLabel} {(log.reduce((n, r) => n + r.score, 0) / log.length).toFixed(1)}/8</span>
            )}
          </div>
        </Reveal>

        {/* 8 条硬标准 */}
        <section className="mt-12">
          <Reveal>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
              <CheckCircle2 className="h-6 w-6 text-brand-2" /> {u.standardsTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{u.standardsIntro}</p>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {standards.map((s, i) => (
              <Reveal key={s.id} delay={Math.min(i * 0.04, 0.24)}>
                <div id={s.id} className="glass h-full rounded-2xl p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] font-semibold text-brand-2">{s.id}</span>
                    <span className="font-mono text-[11px] text-muted">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
                  <p className="mt-3 border-t border-ink/10 pt-3 text-xs leading-relaxed text-ink/70">
                    <span className="font-semibold text-ink">{u.benchLabel}：</span>{s.bench}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 每日更新清单 */}
        <section className="mt-12">
          <Reveal>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
              <CalendarClock className="h-6 w-6 text-brand-2" /> {u.checklistTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{u.checklistIntro}</p>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {u.checklist.map((x, i) => (
              <Reveal key={x.title} delay={i * 0.05}>
                <div className="glass h-full rounded-2xl p-5">
                  <h3 className="text-base font-bold text-ink">{x.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{x.desc}</p>
                  <span className="mt-4 inline-block rounded-full bg-brand/10 px-3 py-1 font-mono text-[11px] font-semibold text-brand">
                    {x.cadence}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 后台数据快照状态 */}
        <section className="mt-12">
          <Reveal>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
              <Database className="h-6 w-6 text-brand-2" /> {u.snapshotTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{u.snapshotIntro}</p>
          </Reveal>
          <Reveal delay={0.05}>
            {staleDays !== null && staleDays > 1 && (
              <div className="mb-4 rounded-xl border-l-4 border-accent bg-surface px-5 py-3 text-sm leading-relaxed text-muted">
                {u.staleNote.replace("{n}", String(staleDays)).replace("{day}", snapDay)}
              </div>
            )}
            <div className="mt-6 glass rounded-2xl p-5">
              {snap ? (
                <>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {[
                      [u.snapshotLabels.generated, snap.generated_at],
                      [u.snapshotLabels.window, snap.window],
                      [u.snapshotLabels.sources, String(snap.sources)],
                      [u.snapshotLabels.records, String(snap.records)],
                      [u.snapshotLabels.status, snap.partial || snap.errors ? `partial · ${snap.errors} errors` : "complete"],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <div className="text-xs text-muted">{label}</div>
                        <div className="mt-1 break-words font-mono text-sm font-semibold text-ink">{value}</div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 border-t border-ink/10 pt-4 font-mono text-[11px] text-muted">
                    GDY-SP-D · data/analytics/latest.json · GA4 / GSC
                  </p>
                </>
              ) : (
                <p className="text-sm text-muted">—</p>
              )}
            </div>
          </Reveal>
        </section>

        {/* 真实更新日志 */}
        <section className="mt-12">
          <Reveal>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
              <FileText className="h-6 w-6 text-brand-2" /> {u.logTitle}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{u.logIntro}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-6 overflow-x-auto rounded-2xl border border-ink/10">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead className="bg-brand/8">
                  <tr>
                    {[u.logColumns.date, u.logColumns.article, u.logColumns.langs, u.logColumns.methods, u.logColumns.standard, u.logColumns.link].map((h) => (
                      <th key={h} className="border-b border-ink/10 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-ink">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {log.length ? (
                    log.map((r, i) => (
                      <tr key={r.slug} className={i % 2 ? "bg-surface" : ""}>
                        <td className="border-b border-ink/5 px-4 py-3 font-mono text-xs text-muted">{r.date}</td>
                        <td className="border-b border-ink/5 px-4 py-3 font-medium leading-snug text-ink">{r.title}</td>
                        <td className="border-b border-ink/5 px-4 py-3 font-mono text-xs text-ink/80">{r.langs}</td>
                        <td className="border-b border-ink/5 px-4 py-3 font-mono text-[11px] leading-relaxed text-muted">{r.methods}</td>
                        <td className="border-b border-ink/5 px-4 py-3">
                          <span className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold ${r.score >= 8 ? "bg-emerald-500/12 text-emerald-700" : "bg-ink/5 text-muted"}`}>
                            {r.score}/8
                          </span>
                        </td>
                        <td className="border-b border-ink/5 px-4 py-3">
                          <Link href={`/news/${r.slug}`} className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
                            <ArrowUpRight className="h-3.5 w-3.5" /> {u.logColumns.link}
                          </Link>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan={6} className="px-4 py-6 text-center text-sm text-muted">{u.logEmpty}</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </Reveal>
        </section>

        <Reveal>
          <div className="mt-10 rounded-2xl border border-ink/10 bg-white/60 p-5">
            <h3 className="text-sm font-bold text-ink">{u.versionTitle}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">{u.versionBody}</p>
            <p className="mt-3 border-t border-ink/10 pt-3 font-mono text-[11px] text-muted">
              GDY-DU · {u.versionLabel} v{UPDATES_VERSION} · {u.updatedLabel} {UPDATES_DATE}
            </p>
          </div>
        </Reveal>
      </div>

      <CtaSection />
    </>
  );
}
