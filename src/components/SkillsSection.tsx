import { SKILL_CATEGORIES } from '../data/skills';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-deep)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
            Technical Skills
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Verified across source repositories—every language, framework, database, and hardware interface lists the concrete project where it is implemented.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6"
            >
              <div className="border-b border-[var(--border-subtle)] pb-4">
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {category.summary}
                </p>
              </div>

              <ul className="mt-4 space-y-3">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <span className="shrink-0 text-sm font-medium text-[var(--text-primary)]">
                      {item.name}
                    </span>
                    <span className="text-xs text-[var(--text-muted)] sm:text-right">
                      {item.evidence}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
