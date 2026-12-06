import { JOURNEY_PHASES } from '../data/journey';

export function JourneySection() {
  return (
    <section
      id="journey"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-deep)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
            Development Journey
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Engineering progression traced directly across my local codebases—from early HTML/Java labs and Arduino serial circuits to full-stack POS apps, native Kotlin sensors, and WebGL systems.
          </p>
        </div>

        <ol className="relative space-y-6 border-l border-[var(--border-subtle)] pl-6 sm:pl-8">
          {JOURNEY_PHASES.map((step) => (
            <li key={step.phase} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-6 -left-[31px] h-3 w-3 rounded-xs border border-[var(--accent)] bg-[var(--bg-deep)] sm:-left-[39px]"
              />

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-xs font-medium text-[var(--accent-ink)]">
                    {step.phase}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">{step.periodLabel}</span>
                </div>

                <h3 className="mt-2 text-xl font-semibold text-[var(--text-primary)]">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {step.summary}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-[var(--text-secondary)]">
                  {step.milestones.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="font-mono-tech text-[var(--accent-ink)]" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {step.artifacts.map((artifact) => (
                    <span
                      key={artifact}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                    >
                      {artifact}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
