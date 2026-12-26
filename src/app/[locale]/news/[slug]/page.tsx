import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import {
  getAllNews,
  formatNewsDate,
  getNewsBySlug,
  getNewsSlugs,
  localized,
} from "@/lib/news";
import type { Locale } from "@/i18n/routing";
import Reveal from "@/components/ui/Reveal";
import NewsCard from "@/components/NewsCard";
import NewsBody, { NewsToc, extractFaq, parseNewsBody } from "@/components/NewsBody";
import SocialLinks from "@/components/SocialLinks";
import { asset } from "@/lib/asset";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd, faqJsonLd, pageAlternates } from "@/lib/seo";
import { ArrowLeft, CalendarDays, ExternalLink } from "lucide-react";

export const dynamicParams = false;

export function generateStaticParams() {
  const locales = ["en", "zh", "vi", "th", "id", "ms", "ar"] as const;
  return locales.flatMap((locale) =>
    getNewsSlugs().map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getNewsBySlug(slug);
  if (!post) return {};
  const loc = locale as Locale;
  return {
    title: localized(post.title, loc),
    description: localized(post.excerpt, loc),
    alternates: pageAlternates(locale, `/news/${slug}`),
    openGraph: { type: "article", publishedTime: post.date },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const post = getNewsBySlug(slug);
  if (!post) notFound();

  const t = await getTranslations("news");
  const title = localized(post.title, loc);
  const excerpt = localized(post.excerpt, loc);
  const body = localized(post.body, loc);
  const isCompany = post.category === "company";
  const catLabel = isCompany ? t("categoryCompany") : t("categoryIndustry");
  const dateStr = formatNewsDate(post.date, loc, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const related = getAllNews()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);
  const blocks = parseNewsBody(body);
  const headings = blocks
    .filter((b): b is Extract<typeof b, { type: "h2" }> => b.type === "h2")
    .map((b) => ({ id: b.id, text: b.text }));
  const faq = extractFaq(blocks);

  return (
    <div className="pt-16">
      <JsonLd
        data={articleJsonLd({
          locale,
          slug: post.slug,
          title,
          excerpt,
          date: post.date,
          dateModified: post.updated,
        })}
      />
      {faq.length > 0 && <JsonLd data={faqJsonLd(faq)} />}
      <article className="py-12 sm:py-16">
        <div className="container-x max-w-3xl">
          <Reveal>
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition hover:gap-3"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              {t("back")}
            </Link>
          </Reveal>

          <Reveal className="mt-5">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                  isCompany
                    ? "bg-brand/10 text-brand"
                    : "bg-brand-2/15 text-brand-3"
                }`}
              >
                {catLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                <CalendarDays className="h-4 w-4" />
                {t("publishedOn")} {dateStr}
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-bold text-ink sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 text-lg text-muted">{excerpt}</p>
          </Reveal>
        </div>

        <Reveal className="container-x max-w-4xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(post.cover ?? "/images/hero-factory.jpg")}
            alt={title}
            className="mt-6 w-full rounded-2xl object-cover shadow-lg"
          />
        </Reveal>

        <div className="container-x max-w-3xl">
          <NewsToc headings={headings} />

          <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-ink/90">
            <NewsBody blocks={blocks} />
          </div>

          {(post.standards || post.updated || post.source) && (
            <div className="mt-10 rounded-2xl border border-ink/10 bg-surface px-5 py-4 text-sm text-muted">
              <div className="text-xs font-semibold uppercase tracking-wider text-ink">
                Method &amp; revision
              </div>
              <dl className="mt-3 grid gap-2 sm:grid-cols-2">
                {post.standards && (
                  <div>
                    <dt className="text-xs text-muted">Reference methods</dt>
                    <dd className="mt-0.5 font-medium text-ink">{post.standards}</dd>
                  </div>
                )}
                {post.updated && (
                  <div>
                    <dt className="text-xs text-muted">Last revision</dt>
                    <dd className="mt-0.5 font-medium text-ink">{post.updated}</dd>
                  </div>
                )}
              </dl>
              {post.source && (
                <a
                  href={post.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 font-semibold text-brand hover:underline"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {post.source.label}
                </a>
              )}
            </div>
          )}

          {/* 关注我们 / 社媒 */}
          <div className="mt-10 rounded-2xl glass p-6">
            <h2 className="text-lg font-semibold text-ink">
              {t("shareTitle")}
            </h2>
            <p className="mt-1 text-sm text-muted">{t("shareDesc")}</p>
            <div className="mt-4">
              <SocialLinks />
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-ink/10 py-14">
          <div className="container-x">
            <h2 className="mb-8 text-2xl font-bold text-ink">
              {t("relatedTitle")}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <NewsCard key={p.slug} post={p} locale={loc} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
