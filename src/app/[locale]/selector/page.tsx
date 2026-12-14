import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/JsonLd";
import FilmSelector, { type SelectorCandidate } from "@/components/FilmSelector";
import { asset } from "@/lib/asset";
import { getProductSeries } from "@/lib/products";
import { selectorDict, SELECTOR_STEPS } from "@/lib/selector-i18n";
import {
  SITE_URL,
  pageAlternates,
  breadcrumbJsonLd,
  faqJsonLd,
} from "@/lib/seo";
import { ArrowRight, ClipboardList, ShieldCheck } from "lucide-react";

/** 英文参数索引：匹配只基于英文，展示用本地化文案，保证 7 语种结果一致 */
function englishIndex(): Map<string, string> {
  const map = new Map<string, string>();
  for (const s of getProductSeries("en")) {
    for (const m of s.models) {
      if (!m.code) continue;
      const text = [
        s.name,
        s.intro,
        m.name,
        m.tagline,
        ...m.highlights,
        ...m.structure,
        ...m.applications,
        ...m.specs.map((sp) => `${sp.label} ${sp.value}${sp.unit || ""}`),
      ]
        .join(" ")
        .toLowerCase();
      map.set(m.code, text);
    }
  }
  return map;
}

function candidatesFor(locale: string): SelectorCandidate[] {
  const en = englishIndex();
  return getProductSeries(locale).flatMap((s) =>
    s.models
      .filter((m) => m.code)
      .map((m) => ({
        code: m.code as string,
        name: m.name,
        series: s.name,
        image: asset(m.image),
        tagline: m.tagline,
        englishText: en.get(m.code as string) || "",
      })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const d = selectorDict(locale);
  return {
    title: d.metaTitle,
    description: d.metaDesc,
    alternates: pageAlternates(locale, "/selector"),
  };
}

export default async function SelectorPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const d = selectorDict(locale);
  const candidates = candidatesFor(locale);

  return (
    <div className="pt-16">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "GDY", url: `${SITE_URL}/${locale}` },
          { name: d.navLabel, url: `${SITE_URL}/${locale}/selector` },
        ])}
      />
      <JsonLd
        data={faqJsonLd(
          SELECTOR_STEPS.map((s, i) => ({
            q: d.stepTitles[i],
            a: `${d.stepHints[i]} ${d.options[i].join(" / ")}. ${d.disclaimer}`,
          })),
        )}
      />

      <section className="py-12 sm:py-16">
        <div className="container-x">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-brand/15 px-4 py-1.5 text-xs font-semibold text-brand-2">
              {d.badge}
            </span>
            <h1 className="mt-5 text-3xl font-bold leading-tight text-ink sm:text-5xl">
              {d.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {d.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_260px] lg:items-start">
            <FilmSelector locale={locale} candidates={candidates} />

            <aside className="space-y-4">
              <div className="glass rounded-2xl p-5">
                <div className="flex items-center gap-2 font-semibold text-ink">
                  <ClipboardList className="h-4 w-4 text-brand-2" />
                  {d.stepLabels.join(" · ")}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {d.disclaimer}
                </p>
              </div>
              <div className="glass rounded-2xl p-5">
                <div className="flex items-center gap-2 font-semibold text-ink">
                  <ShieldCheck className="h-4 w-4 text-brand-2" />
                  {d.requestSample}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {d.resultIntro}
                </p>
                <Link
                  href="/free-sample"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-2 transition hover:opacity-80"
                >
                  {d.requestSample}
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </Link>
              </div>
              <Link
                href="/quality"
                className="glass glass-hover block rounded-2xl p-5 text-sm font-semibold text-ink transition hover:text-brand-2"
              >
                {d.matchOn} · {d.stepLabels[2]}
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
