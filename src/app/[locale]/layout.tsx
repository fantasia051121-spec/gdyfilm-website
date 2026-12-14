import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { routing, type Locale } from "@/i18n/routing";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import JsonLd from "@/components/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { seoTitleDescription } from "@/lib/seo-meta";
import { getProductSeries } from "@/lib/products";
import "../globals.css";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const seo = seoTitleDescription("/", locale);
  return {
    metadataBase: new URL("https://www.gdyfilm.com"),
    title: seo.title || t("title"),
    description: seo.description || t("description"),
    keywords: seo.keywords,
    icons: { icon: "/favicon.png" },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";

  // 需求登记的产品下拉：只把「名称 + 编号」这层薄数据传给客户端（不是整个产品目录）
  const productOptions = getProductSeries(locale).flatMap((s) =>
    s.models.map((m) => (m.code ? `${m.name} · ${m.code}` : m.name))
  );

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body className="min-h-screen">
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ChatWidget productOptions={productOptions} />
          <GoogleAnalytics />
          <Analytics />
          <JsonLd data={organizationJsonLd()} />
          <JsonLd data={websiteJsonLd()} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
