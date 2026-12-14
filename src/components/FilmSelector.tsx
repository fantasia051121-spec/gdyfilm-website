"use client";

import { useMemo, useState } from "react";
import { Link } from "@/i18n/navigation";
import { trackEvent } from "@/lib/gtag";
import {
  SELECTOR_STEPS,
  selectorDict,
  type SelectorStep,
} from "@/lib/selector-i18n";
import { ArrowLeft, ArrowRight, Check, RotateCcw, Sparkles } from "lucide-react";

export type SelectorCandidate = {
  code: string;
  name: string;
  series: string;
  image: string;
  tagline: string;
  /** 英文参数文本，仅用于匹配，保证 7 语种结果一致 */
  englishText: string;
};

type Answers = Record<string, string>;

function scoreCandidate(c: SelectorCandidate, answers: Answers, steps: SelectorStep[]) {
  let score = 0;
  const hits: string[] = [];
  for (const step of steps) {
    const chosen = answers[step.key];
    if (!chosen) continue;
    const opt = step.options.find((o) => o.value === chosen);
    if (!opt) continue;
    if (opt.keywords.some((k) => c.englishText.includes(k.toLowerCase()))) {
      score += step.weight;
      hits.push(step.key);
    }
  }
  return { score, hits };
}

export default function FilmSelector({
  locale,
  candidates,
}: {
  locale: string;
  candidates: SelectorCandidate[];
}) {
  const d = selectorDict(locale);
  const [step, setStep] = useState(0); // 0..4 提问, 5 结果
  const [answers, setAnswers] = useState<Answers>({});

  const results = useMemo(() => {
    const ranked = candidates
      .map((c) => ({ c, ...scoreCandidate(c, answers, SELECTOR_STEPS) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    if (ranked.length === 0) {
      return { list: candidates.slice(0, 3).map((c) => ({ c, score: 0, hits: [] as string[] })), noMatch: true };
    }
    return { list: ranked, noMatch: false };
  }, [answers, candidates]);

  function choose(value: string) {
    const key = SELECTOR_STEPS[step].key;
    setAnswers((a) => ({ ...a, [key]: value }));
    if (step < SELECTOR_STEPS.length - 1) {
      setStep(step + 1);
    } else {
      setStep(SELECTOR_STEPS.length);
      trackEvent("selector_complete", { locale, ...answers, [key]: value });
    }
  }

  function reset() {
    setAnswers({});
    setStep(0);
  }

  const current = SELECTOR_STEPS[Math.min(step, SELECTOR_STEPS.length - 1)];
  const showResult = step === SELECTOR_STEPS.length;

  return (
    <div className="glass rounded-3xl p-6 sm:p-9">
      {/* 进度 */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold tracking-wide text-brand-2">
          {d.stepOf.replace("{n}", String(Math.min(step + 1, 5)))}
        </span>
        <div className="flex gap-1.5">
          {SELECTOR_STEPS.map((s, i) => (
            <span
              key={s.key}
              className={`h-1.5 w-8 rounded-full transition-colors ${
                i < step || showResult ? "bg-brand-2" : "bg-ink/10"
              }`}
            />
          ))}
        </div>
      </div>

      {!showResult ? (
        <div className="mt-8">
          <h2 className="text-xl font-bold text-ink sm:text-2xl">
            {d.stepTitles[step]}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {d.stepHints[step]}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {current.options.map((opt, i) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => choose(opt.value)}
                className={`group flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition ${
                  answers[current.key] === opt.value
                    ? "border-brand bg-brand/5 text-ink"
                    : "border-ink/10 bg-white/60 text-ink/85 hover:border-brand/40 hover:bg-brand/5"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-xs text-brand-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {d.options[step][i]}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-brand-2 opacity-0 transition group-hover:opacity-100 rtl:rotate-180" />
              </button>
            ))}
          </div>
          <div className="mt-7 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-ink disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              {d.back}
            </button>
            <span className="text-xs text-muted">{d.stepLabels[step]}</span>
          </div>
        </div>
      ) : (
        <div className="mt-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="flex items-center gap-2 text-xl font-bold text-ink sm:text-2xl">
                <Sparkles className="h-5 w-5 text-brand-2" />
                {d.resultTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                {results.noMatch ? d.noMatch : d.resultIntro}
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-ink/10 px-3 py-2 text-xs text-muted transition hover:text-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {d.reset}
            </button>
          </div>

          <div className="mt-6 space-y-3">
            {results.list.map(({ c, hits, score }, i) => (
              <div
                key={c.code}
                className="rounded-2xl border border-ink/10 bg-white/60 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-ink/85 px-2 py-1 font-mono text-xs font-bold text-white">
                        {c.code}
                      </span>
                      {i === 0 && !results.noMatch && (
                        <span className="rounded-full bg-brand/15 px-2.5 py-1 text-xs font-semibold text-brand-2">
                          #1
                        </span>
                      )}
                    </div>
                    <div className="mt-2 font-semibold text-ink">{c.name}</div>
                    <div className="mt-1 text-xs text-muted">{c.series}</div>
                    {c.tagline && (
                      <p className="mt-2 text-sm leading-relaxed text-ink/75">
                        {c.tagline}
                      </p>
                    )}
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.image}
                    alt={c.code}
                    className="h-20 w-28 shrink-0 rounded-lg border border-ink/10 bg-white object-contain"
                  />
                </div>

                {hits.length > 0 && (
                  <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs text-muted">
                    <span>{d.matchOn}:</span>
                    {hits.map((h) => {
                      const idx = SELECTOR_STEPS.findIndex((s) => s.key === h);
                      return (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 text-brand-2"
                        >
                          <Check className="h-3 w-3" />
                          {d.stepLabels[idx]}
                        </span>
                      );
                    })}
                    <span className="font-mono">· {score.toFixed(1)}</span>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2">
                  <Link href={`/products/${c.code}`} className="btn-ghost text-sm">
                    {d.viewProduct}
                  </Link>
                  <Link
                    href={`/free-sample?model=${encodeURIComponent(c.code)}`}
                    onClick={() =>
                      trackEvent("selector_sample_click", { locale, model: c.code })
                    }
                    className="btn-primary text-sm"
                  >
                    {d.requestSample}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 rounded-xl bg-ink/[0.04] p-4 text-xs leading-relaxed text-muted">
            {d.disclaimer}
          </p>
          <button
            type="button"
            onClick={() => setStep(SELECTOR_STEPS.length - 1)}
            className="mt-5 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            {d.back}
          </button>
        </div>
      )}
    </div>
  );
}
