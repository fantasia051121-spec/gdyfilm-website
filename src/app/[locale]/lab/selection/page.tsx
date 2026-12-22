import { setRequestLocale } from "next-intl/server";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/ui/Reveal";
import CtaSection from "@/components/CtaSection";
import LabSelectionMatrix from "@/components/LabSelectionMatrix";
import { labFor, LAB_VERSION, LAB_UPDATED } from "@/data/lab";
import { getSelectionRows, getSelectionFilters } from "@/lib/lab";
import { pageAlternates, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const c = labFor(locale);
  return {
    title: c.meta.selection.title,
    description: c.meta.selection.description,
    alternates: pageAlternates(locale, "/lab/selection"),
  };
}

export default async function LabSelectionPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = labFor(locale);
  const rows = getSelectionRows(locale);
  const filters = getSelectionFilters(locale);
  const path = `/${locale}/lab/selection`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: c.common.breadcrumbHome, url: `${SITE_URL}/${locale}` },
          { name: c.brand, url: `${SITE_URL}/${locale}/lab` },
          { name: c.nav.selection, url: `${SITE_URL}${path}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          "@id": `${SITE_URL}${path}#selection`,
          name: c.meta.selection.title,
          identifier: "GDY-SP-S",
          description: c.meta.selection.description,
          url: `${SITE_URL}${path}`,
          inLanguage: locale,
          version: LAB_VERSION,
          dateModified: LAB_UPDATED,
          variableMeasured: ["model code", "series", "adhesive system", "peel strength", "temperature", "thickness"],
          creator: { "@id": `${SITE_URL}/#organization` },
          isAccessibleForFree: true,
        }}
      />

      <div className="container-x py-12">
        <Reveal>
          <span className="text-sm font-semibold uppercase tracking-wider text-brand-2">{c.selection.badge}</span>
          <h1 className="mt-3 text-3xl font-bold leading-tight text-ink sm:text-4xl">{c.selection.title}</h1>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted sm:text-base">
            {c.selection.intro}
          </p>
          <div className="mt-4 flex flex-wrap gap-3 font-mono text-[11px] text-muted">
            <span>GDY-SP-S · {c.versionLabel} v{LAB_VERSION}</span>
            <span>{c.updatedLabel} {LAB_UPDATED}</span>
            <span>{c.selection.count.replace("{n}", String(rows.length))}</span>
          </div>
        </Reveal>

        <div className="mt-8">
          <LabSelectionMatrix rows={rows} filters={filters} labels={c.selection} locale={locale} />
        </div>
      </div>

      <CtaSection />
    </>
  );
}
