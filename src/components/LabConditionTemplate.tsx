"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function LabConditionTemplate({
  template,
  copyLabel,
  note,
}: {
  template: string;
  copyLabel: string;
  note: string;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(template);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs font-bold text-brand-2">GDY-SP-F · v1.0</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-ink/12 bg-white/80 px-3 py-1.5 text-xs font-semibold text-ink/75 transition hover:border-brand/40 hover:text-brand"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "OK" : copyLabel}
        </button>
      </div>
      <pre className="mt-4 overflow-x-auto rounded-xl border border-ink/10 bg-white/70 p-4 font-mono text-xs leading-6 text-ink/85">
        {template}
      </pre>
      <p className="mt-3 text-xs leading-relaxed text-muted">{note}</p>
    </div>
  );
}
