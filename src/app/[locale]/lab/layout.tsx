import type { ReactNode } from "react";
import { setRequestLocale } from "next-intl/server";
import LabTabs from "@/components/LabTabs";
import { labFor } from "@/data/lab";

export default async function LabLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = labFor(locale);
  return (
    <div className="pt-16">
      <LabTabs labels={{ ...c.nav, versionLabel: c.versionLabel }} />
      {children}
    </div>
  );
}
