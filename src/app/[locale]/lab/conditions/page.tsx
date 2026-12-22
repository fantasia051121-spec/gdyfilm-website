import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/CtaSection";
import LabConditionTemplate from "@/components/LabConditionTemplate";
import { ClipboardList } from "lucide-react";
import { labFor, LAB_VERSION, LAB_UPDATED } from "@/data/lab";
import { conditionTemplate } from "@/lib/lab";
import { pageAlternates, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = labFor(locale);
  return {
    title: c.meta.conditions.title,
    description: c.meta.conditions.description,
    alternates: pageAlternates(locale, "/lab/conditions"),
  };
}

export default async function LabConditionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = labFor(locale);
  const path = `/${locale}/lab/conditions`;
  const H = c.conditions.headers;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: `${SITE_URL}/${locale}` },
          { name: c.brand, url: `${SITE_URL}/${locale}/lab` },
          { name: c.nav.conditions, url: `${SITE_URL}${path}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTermSet",
          "@id": `${SITE_URL}${path}#fields`,
          name: c.meta.conditions.title,
          description: c.conditions.intro,
          inLanguage: locale,
          version: LAB_VERSION,
          dateModified: LAB_UPDATED,
          hasDefinedTerm: c.fields.map((f) => ({
            "@type": "DefinedTerm",
            "@id": `${SITE_URL}${path}#${f.code}`,
            identifier: f.code,
            name: f.name,
            description: `${f.type} · ${f.domain} · ${f.why}`,
          })),
        }}
      />

      <div className="container-x py-12">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-2">{c.conditions.badge}</span>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-ink sm:text-4xl">{c.conditions.title}</h1>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted sm:text-base">{c.conditions.intro}</p>
          <div className="mt-4 flex flex-wrap gap-3 font-mono text-[11px] text-muted">
            <span>GDY-SP-F01–F{c.fields.length}</span>
            <span>{c.versionLabel} v{LAB_VERSION}</span>
            <span>{c.updatedLabel} {LAB_UPDATED}</span>
          </div>
        </Reveal>

        <section className="mt-10">
          <Reveal>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-ink">
              <ClipboardList className="h-6 w-6 text-brand-2" /> {c.conditions.badge}
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="glass mt-6 overflow-hidden rounded-2xl">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] text-sm">
                  <thead className="bg-ink/[0.04] text-left text-xs font-semibold text-ink/70">
                    <tr>
                      {[H.code, H.name, H.type, H.domain, H.why].map((h) => (
                        <th key={h} className="px-4 py-3">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {c.fields.map((f) => (
                      <tr key={f.code} className="border-t border-ink/[0.07] align-top transition hover:bg-brand/[0.03]">
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-bold text-brand-3">{f.code}</td>
                        <td className="whitespace-nowrap px-4 py-3 font-semibold text-ink">{f.name}</td>
                        <td className="whitespace-nowrap px-4 py-3 text-xs text-muted">{f.type}</td>
                        <td className="px-4 py-3 text-xs leading-relaxed text-ink/80">{f.domain}</td>
                        <td className="px-4 py-3 text-xs leading-relaxed text-muted">{f.why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="mt-14">
          <Reveal>
            <h2 className="text-2xl font-bold text-ink">{c.conditions.templateTitle}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{c.conditions.templateIntro}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-6">
              <LabConditionTemplate
                template={conditionTemplate(c)}
                copyLabel={c.conditions.copyLabel}
                note={c.conditions.templateNote}
              />
            </div>
          </Reveal>
        </section>

        <Reveal>
          <div className="mt-10 rounded-2xl border border-ink/10 bg-white/60 p-5">
            <h3 className="text-sm font-bold text-ink">{c.common.disclaimerTitle}</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">{c.common.disclaimer}</p>
            <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-brand-2">
              <Link href="/lab/methods" className="hover:opacity-80">{c.nav.methods} →</Link>
              <Link href="/lab/selection" className="hover:opacity-80">{c.nav.selection} →</Link>
              <Link href="/contact" className="hover:opacity-80">{c.home.contributeButton} →</Link>
            </div>
          </div>
        </Reveal>
      </div>

      <CtaSection />
    </>
  );
}
