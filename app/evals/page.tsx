import type { Metadata } from "next";
import { Reveal } from "@/components/home/reveal";
import { EvalFlow } from "@/components/evals/eval-flow";
import { EvalsDashboard } from "@/components/evals/evals-dashboard";
import { DIMENSIONS, EVAL_META } from "@/lib/evals/suites";

export const metadata: Metadata = {
  title: "Evals — AI Legal Agents OS",
  description:
    "A mock-up of an eval report for a legal agent: 20 example prompts and six scoring dimensions. The answers and scores are written by hand, not produced by a model.",
};

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-accent-2">
      <span className="h-px w-6 bg-accent-2/70" />
      {children}
    </span>
  );
}

export default function EvalsPage() {
  return (
    <div>
      {/* Header */}
      <div className="mx-auto w-full max-w-6xl px-5 pt-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface/70 px-3.5 py-1.5 text-xs font-medium text-text-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
          Design mock-up · example data
        </span>
        <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-text">
          Evals
        </h1>
        <div
          role="note"
          className="mt-5 max-w-2xl rounded-xl border border-brass/50 bg-brass/10 p-4"
        >
          <p className="text-sm font-semibold text-text">These scores are not real results</p>
          <p className="mt-1 text-sm leading-relaxed text-text-soft">
            The answers, scores, judge comments, latency and token counts on this page
            were written by hand. No model was run or judged. The page shows how an eval
            report for a legal agent could look.
          </p>
        </div>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-soft">
          A legal agent should be measured before anyone relies on it. This design uses{" "}
          <strong className="text-text">{EVAL_META.size} example prompts</strong>, each with a
          reference answer, and six scoring dimensions. In a working version, a model
          would score each output and a lawyer would check a sample of those scores.
        </p>
      </div>

      {/* Method */}
      <section className="mx-auto w-full max-w-6xl px-5 py-12">
        <Reveal>
          <Kicker>The method</Kicker>
          <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-text sm:text-3xl">
            How the scoring is designed
          </h2>
        </Reveal>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { v: String(EVAL_META.size), l: "Golden prompts", s: "with reference answers" },
            { v: "6", l: "Scoring dimensions", s: "per response" },
            { v: EVAL_META.scale, l: "Score scale", s: EVAL_META.judge },
            { v: `≥ ${EVAL_META.passThreshold.toFixed(1)}`, l: "Pass threshold", s: "overall, out of 5" },
          ].map((m, i) => (
            <Reveal
              key={m.l}
              delay={i * 70}
              className="card-ring rounded-2xl border border-border-soft bg-surface/80 p-5"
            >
              <p className="font-display text-3xl font-semibold text-accent">{m.v}</p>
              <p className="mt-1 text-sm font-medium text-text">{m.l}</p>
              <p className="text-xs text-text-soft">{m.s}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Dimensions */}
      <section className="border-y border-border-soft bg-surface/50">
        <div className="mx-auto w-full max-w-6xl px-5 py-12">
          <Reveal>
            <Kicker>The dimensions</Kicker>
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-text sm:text-3xl">
              Six things a judge would check
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DIMENSIONS.map((d, i) => (
              <Reveal
                key={d.key}
                delay={i * 60}
                className="rounded-2xl border border-border-soft bg-surface/70 p-5"
              >
                <p className="font-display text-lg font-semibold text-text">{d.key}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-text-soft">{d.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process flow */}
      <section className="mx-auto w-full max-w-6xl px-5 py-12">
        <Reveal>
          <Kicker>The process</Kicker>
          <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-text sm:text-3xl">
            How an evaluation would run
          </h2>
          <p className="mb-5 mt-3 max-w-2xl text-sm leading-relaxed text-text-soft">
            In a working version, each prompt would run through the agent, a model
            would score the output against the reference answer on all six dimensions,
            and a pass threshold would decide whether it ships.
          </p>
          <EvalFlow />
        </Reveal>
      </section>

      {/* Interactive run */}
      <EvalsDashboard />
    </div>
  );
}
