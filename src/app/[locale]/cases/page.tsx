import { setRequestLocale } from "next-intl/server";
import CasesSection from "@/components/CasesSection";
import CtaSection from "@/components/CtaSection";
import { pageAlternates } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { alternates: pageAlternates(locale, "/cases") };
}

export default async function CasesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="pt-16">
      <CasesSection headingLevel="h1" />
      <CtaSection />
    </div>
  );
}
