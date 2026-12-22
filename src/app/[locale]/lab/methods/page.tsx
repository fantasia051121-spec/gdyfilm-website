import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/CtaSection";
import { ArrowRight, FlaskConical, ListChecks } from "lucide-react";
import { labFor, LAB_VERSION, LAB_UPDATED } from "@/data/lab";
import { pageAlternates, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = labFor(locale);
  return {
    title: c.meta.methods.title,
    description: c.meta.methods.description,
    alternates: pageAlternates(locale, "/lab/methods"),
  };
}

export default async function LabMethodsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = labFor(locale);
  const path = `/${locale}/lab/methods`;
  const L = c.methods.labels;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: `${SITE_URL}/${locale}` },
          { name: c.brand, url: `${SITE_URL}/${locale}/lab` },
          { name: c.nav.methods, url: `${SITE_URL}${path}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          "@id": `${SITE_URL}${path}#method-list`,
          name: c.methods.title,
          description: c.methods.intro,
          numberOfItems: c.methodsList.length,
          itemListElement: c.methodsList.map((m, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "TechArticle",
              "@id": `${SITE_URL}${path}#${m.id}`,
              headline: m.title,
              identifier: m.id,
              description: `${m.scope} ${m.variables}`,
              url: `${SITE_URL}${path}#${m.id}`,
              dateModified: LAB_UPDATED,
              version: LAB_VERSION,
              author: { "@id": `${SITE_URL}/#organization` },
            },
          })),
        }}
      />

      <div className="container-x py-12">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-2">{c.methods.badge}</span>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-ink sm:text-4xl">{c.methods.title}</h1>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted sm:text-base">{c.methods.intro}</p>
          <div className="mt-4 flex flex-wrap gap-3 font-mono text-[11px] text-muted">
            <span>{c.versionLabel} v{LAB_VERSION}</span>
            <span>{c.updatedLabel} {LAB_UPDATED}</span>
            <span>{c.methodsList.length} GDY-SP-M</span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8 glass rounded-2xl p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-ink">
              <ListChecks className="h-4 w-4 text-brand-2" /> {c.methods.tocTitle}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {c.methodsList.map((m) => (
                <a
                  key={m.id}
                  href={`#${m.id}`}
                  className="rounded-lg border border-ink/10 bg-white/70 px-3 py-1.5 font-mono text-[11px] text-brand-3 transition hover:border-brand/40 hover:bg-white"
                >
                  {m.id}
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 space-y-6">
          {c.methodsList.map((m, i) => (
            <Reveal key={m.id} delay={Math.min(i * 0.03, 0.18)}>
              <article id={m.id} className="glass scroll-mt-32 rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs font-bold text-brand-2">{m.id}</span>
                    <h2 className="mt-1.5 text-xl font-bold text-ink">{m.title}</h2>
                  </div>
                  <span className="rounded-full border border-ink/10 bg-white/70 px-3 py-1 font-mono text-[11px] text-muted">
                    v{LAB_VERSION}
                  </span>
                </div>

                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                  <div className="rounded-xl border border-ink/10 bg-white/60 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wide text-brand-3">{L.scope}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/85">{m.scope}</p>
                    <h3 className="mt-4 text-xs font-bold uppercase tracking-wide text-brand-3">{L.variables}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/85">{m.variables}</p>
                  </div>
                  <div className="rounded-xl border border-ink/10 bg-white/60 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wide text-brand-3">{L.steps}</h3>
                    <ol className="mt-2 space-y-1.5">
                      {m.steps.map((s, k) => (
                        <li key={s} className="flex gap-2 text-sm leading-relaxed text-ink/85">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand/10 font-mono text-[9px] font-bold text-brand-3">
                            {k + 1}
                          </span>
                          {s}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wide text-brand-3">{L.records}</h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {m.records.map((r) => (
                        <span key={r} className="rounded-md bg-brand/5 px-2.5 py-1 text-xs text-ink/80">{r}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wide text-brand-3">{L.criterion}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/85">{m.criterion}</p>
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-2 rounded-xl border border-brand/15 bg-brand/[0.04] p-3.5">
                  <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-brand-2" />
                  <div>
                    <span className="text-xs font-bold text-brand-3">{L.reference} · </span>
                    <span className="text-xs leading-relaxed text-ink/80">{m.reference}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 rounded-2xl border border-ink/10 bg-white/60 p-5">
            <h3 className="text-sm font-bold text-ink">{c.common.disclaimerTitle}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">{c.common.disclaimer}</p>
            <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-brand-2">
              <Link href="/lab/conditions" className="hover:opacity-80">{c.nav.conditions} →</Link>
              <Link href="/lab/data" className="hover:opacity-80">{c.nav.data} →</Link>
              <Link href="/contact" className="hover:opacity-80">{c.home.contributeButton} <ArrowRight className="inline h-3 w-3" /></Link>
            </div>
          </div>
        </Reveal>
      </div>

      <CtaSection />
    </>
  );
}
