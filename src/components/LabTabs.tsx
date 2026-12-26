"use client";

import { usePathname } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { LAB_VERSION } from "@/data/lab";

export interface LabTabLabels {
  overview: string;
  methods: string;
  data: string;
  selection: string;
  conditions: string;
  updates: string;
  versionLabel: string;
}

const TABS = [
  { key: "overview", href: "/lab" },
  { key: "methods", href: "/lab/methods" },
  { key: "data", href: "/lab/data" },
  { key: "selection", href: "/lab/selection" },
  { key: "conditions", href: "/lab/conditions" },
  { key: "updates", href: "/lab/updates" },
] as const;

export default function LabTabs({ labels }: { labels: LabTabLabels }) {
  const pathname = usePathname() || "";
  return (
    <div className="glass sticky top-16 z-40 border-b border-ink/10">
      <div className="container-x flex items-center justify-between gap-4 py-2.5">
        <div className="flex min-w-0 items-center gap-1 overflow-x-auto">
          {TABS.map((tab) => {
            const active =
              tab.href === "/lab"
                ? /\/lab\/?$/.test(pathname)
                : pathname.endsWith(tab.href) || pathname.includes(`${tab.href}/`);
            return (
              <Link
                key={tab.key}
                href={tab.href}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-brand text-white shadow-sm"
                    : "text-ink/70 hover:bg-ink/5 hover:text-brand"
                }`}
              >
                {labels[tab.key]}
              </Link>
            );
          })}
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-ink/10 bg-white/70 px-3 py-1 font-mono text-[11px] text-muted lg:inline-flex">
          GDY-SP · {labels.versionLabel} v{LAB_VERSION}
        </span>
      </div>
    </div>
  );
}
