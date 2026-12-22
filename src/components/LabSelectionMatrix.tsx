"use client";

import { useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import type { SelectionRow } from "@/lib/lab";
import { Search, RotateCcw } from "lucide-react";

export interface SelectionLabels {
  filters: string;
  series: string;
  adhesive: string;
  keyword: string;
  all: string;
  reset: string;
  columns: {
    code: string;
    name: string;
    series: string;
    adhesive: string;
    peel: string;
    temp: string;
    thickness: string;
  };
  empty: string;
  count: string;
  note: string;
}

export default function LabSelectionMatrix({
  rows,
  filters,
  labels,
  locale,
}: {
  rows: SelectionRow[];
  filters: { series: { code: string; name: string }[]; adhesive: string[] };
  labels: SelectionLabels;
  locale: string;
}) {
  const [series, setSeries] = useState("");
  const [adhesive, setAdhesive] = useState("");
  const [keyword, setKeyword] = useState("");

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return rows.filter(
      (r) =>
        (!series || r.seriesCode === series) &&
        (!adhesive || r.adhesive === adhesive) &&
        (!kw || r.search.includes(kw))
    );
  }, [rows, series, adhesive, keyword]);

  const selectClass =
    "w-full rounded-xl border border-ink/12 bg-white/80 px-3 py-2.5 text-sm text-ink outline-none transition focus:border-brand/50";

  return (
    <div>
      <div className="glass rounded-2xl p-5 sm:p-6">
        <h2 className="text-sm font-bold text-ink">{labels.filters}</h2>
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-muted">{labels.series}</span>
            <select className={selectClass} value={series} onChange={(e) => setSeries(e.target.value)}>
              <option value="">{labels.all}</option>
              {filters.series.map((s) => (
                <option key={s.code} value={s.code}>{s.name} ({s.code})</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-muted">{labels.adhesive}</span>
            <select className={selectClass} value={adhesive} onChange={(e) => setAdhesive(e.target.value)}>
              <option value="">{labels.all}</option>
              {filters.adhesive.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-muted">{labels.keyword}</span>
            <div className="relative">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                className={`${selectClass} ps-9`}
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder={labels.keyword}
              />
            </div>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4">
          <span className="font-mono text-xs text-brand-3">{labels.count.replace("{n}", String(filtered.length))}</span>
          <button
            type="button"
            onClick={() => { setSeries(""); setAdhesive(""); setKeyword(""); }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-ink/12 px-3 py-1.5 text-xs font-semibold text-ink/75 transition hover:border-brand/40 hover:text-brand"
          >
            <RotateCcw className="h-3.5 w-3.5" /> {labels.reset}
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass mt-5 rounded-2xl p-10 text-center text-sm text-muted">{labels.empty}</div>
      ) : (
        <div className="glass mt-5 overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-sm">
              <thead className="bg-ink/[0.04] text-left text-xs font-semibold text-ink/70">
                <tr>
                  {[
                    labels.columns.code,
                    labels.columns.name,
                    labels.columns.series,
                    labels.columns.adhesive,
                    labels.columns.peel,
                    labels.columns.temp,
                    labels.columns.thickness,
                  ].map((h) => (
                    <th key={h} className="whitespace-nowrap px-4 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.code} className="border-t border-ink/[0.07] transition hover:bg-brand/[0.03]">
                    <td className="px-4 py-3">
                      <Link href={`/products/${r.code}`} className="font-mono text-xs font-bold text-brand-3 hover:underline">
                        {r.code}
                      </Link>
                    </td>
                    <td className="max-w-[220px] px-4 py-3 text-ink/85">{r.name}</td>
                    <td className="px-4 py-3 text-xs text-muted">{r.series}</td>
                    <td className="px-4 py-3 text-xs text-muted">{r.adhesive || "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink/80">{r.peel || "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink/80">{r.temp || "—"}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink/80">{r.thickness || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="mt-4 rounded-xl border border-ink/10 bg-white/60 p-4 text-xs leading-relaxed text-muted">
        {labels.note}
      </p>
      <span className="sr-only">lab-selection-{locale}</span>
    </div>
  );
}
