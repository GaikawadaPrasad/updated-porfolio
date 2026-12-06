import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';

interface ProjectArchiveSectionProps {
  shouldAnimate: boolean;
  onSelectProject: (project: ProjectItem) => void;
}

function matchesProjectQuery(project: ProjectItem, rawQuery: string): boolean {
  const tokens = rawQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;

  const rawHaystack = [
    project.title,
    project.tagline,
    project.summary,
    project.category,
    project.status,
    ...project.stack,
  ]
    .join(' ')
    .toLowerCase();
  const collapsedHaystack = rawHaystack.replace(/[^a-z0-9]/g, '');

  return tokens.every((token) => {
    if (rawHaystack.includes(token)) return true;
    const collapsedToken = token.replace(/[^a-z0-9]/g, '');
    return collapsedToken.length > 0 && collapsedHaystack.includes(collapsedToken);
  });
}

export function ProjectArchiveSection({
  shouldAnimate,
  onSelectProject,
}: ProjectArchiveSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [query, setQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PROJECTS.length };
    for (const project of PROJECTS) {
      counts[project.category] = (counts[project.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesCat =
        selectedCategory === 'All' || project.category === selectedCategory;
      if (!matchesCat) return false;
      return matchesProjectQuery(project, query);
    });
  }, [selectedCategory, query]);

  const cardTransition = shouldAnimate
    ? { duration: 0.22, ease: [0.32, 0.72, 0, 1] as const }
    : { duration: 0 };

  return (
    <section
      id="archive"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
            Curated Project Showcase
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            Selected flagship and production systems spanning AI search agents, Three.js WebGL, full-stack POS, native Kotlin sensors, Flutter APIs, and ESP32 IoT hardware.
          </p>
        </div>

        {/* Sticky Filter, Search & Count Controls (md+) */}
        <div className="mb-8 space-y-4 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/95 pb-4 backdrop-blur-md md:sticky md:top-16 md:z-20 md:pt-3">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            {/* Category Filter Buttons with shared layoutId constancy */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`relative inline-flex min-h-[38px] shrink-0 items-center gap-2 rounded-lg border px-3.5 text-xs font-medium transition-colors duration-150 ${
                      active
                        ? 'border-transparent text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="archive-active-category"
                        transition={cardTransition}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-lg border border-[var(--accent)] bg-[var(--bg-raised)]"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                    <span className="font-mono-tech relative z-10 tabular-nums text-[11px] text-[var(--text-muted)]">
                      {categoryCounts[category] ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search input with integrated clear button */}
            <div className="relative w-full shrink-0 lg:max-w-xs">
              <label htmlFor="archive-search" className="visually-hidden">
                Search projects by title, status, or stack
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                aria-hidden="true"
              />
              <input
                id="archive-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by title, status, or stack"
                className="min-h-[42px] w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] pr-10 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search filter"
                  className="absolute top-1/2 right-1.5 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
            <p className="tabular-nums" aria-live="polite">
              Showing {filteredProjects.length} of {PROJECTS.length} verified builds
            </p>
            {(selectedCategory !== 'All' || query.trim() !== '') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                }}
                className="text-xs font-medium text-[var(--accent-ink)] hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-10 text-center">
            <p className="text-base font-medium text-[var(--text-primary)]">
              No matching projects found
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Try clearing the search query or switching back to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setQuery('');
              }}
              className="mt-4 inline-flex min-h-[38px] items-center rounded-lg bg-[var(--accent)] px-4 text-xs font-semibold text-[var(--accent-on)]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.id}
                  layout="position"
                  initial={shouldAnimate ? { opacity: 0, scale: 0.97 } : false}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldAnimate ? { opacity: 0, scale: 0.96 } : undefined}
                  transition={cardTransition}
                  className="genie-card group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[0_10px_30px_rgba(0,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/45 hover:shadow-[0_20px_44px_rgba(0,0,0,0.48)]"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Inspect ${project.title} case study`}
                      className="relative block w-full cursor-pointer overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-deep)] text-left focus:outline-none"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        <img
                          src={project.visual.src}
                          alt={project.visual.alt}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14171c]/85 via-transparent to-[#090a0c]/20" />
                        <span
                          className={`font-mono-tech absolute top-3 right-3 shrink-0 whitespace-nowrap rounded-md border px-2 py-0.5 text-[11px] backdrop-blur-md ${
                            project.status === 'Complete' || project.status === 'Academic Flagship'
                              ? 'border-emerald-500/30 bg-[#0d1c16]/85 text-[var(--status-ok)]'
                              : 'border-amber-500/30 bg-[#221a0f]/85 text-[var(--status-warn)]'
                          }`}
                        >
                          {project.status}
                        </span>
                        <span className="font-mono-tech pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded bg-[#090a0c]/90 px-2.5 py-1 text-[11px] text-[var(--accent-ink)] opacity-0 ring-1 ring-white/10 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100">
                          <span>Inspect build</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </div>
                    </button>

                    <div className="px-5 pt-4">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-mono-tech uppercase tracking-wider text-[var(--accent-ink)]">
                          {project.category}
                        </span>
                        <span className="font-mono-tech truncate text-[var(--text-muted)]">
                          {project.visual.accentLabel}
                        </span>
                      </div>

                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="text-left transition-colors hover:text-[var(--accent-ink)]"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 px-5 pb-5">
                    <ul className="mb-4 flex flex-wrap gap-1.5" aria-label="Filter by stack technology">
                      {project.stack.slice(0, 4).map((tech) => {
                        const isFilteredByTech =
                          query.trim().toLowerCase() === tech.toLowerCase();
                        return (
                          <li key={tech}>
                            <button
                              type="button"
                              onClick={() => setQuery(isFilteredByTech ? '' : tech)}
                              aria-pressed={isFilteredByTech}
                              className={`rounded-md border px-2 py-0.5 text-[11px] transition-colors ${
                                isFilteredByTech
                                  ? 'border-[var(--accent)] bg-[var(--bg-raised)] text-[var(--accent-ink)]'
                                  : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
                              }`}
                            >
                              {tech}
                            </button>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[var(--bg-raised)] px-3.5 text-xs font-medium text-[var(--text-primary)] ring-1 ring-[var(--border-subtle)] transition-colors hover:bg-[#242933] hover:ring-[var(--border-hover)]"
                      >
                        <span>Inspect case study</span>
                      </button>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-md px-2 text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                          >
                            <span>Code</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${project.title} live demo`}
                            className="inline-flex min-h-[36px] items-center gap-1 rounded-md px-2 text-xs text-[var(--accent-ink)] transition-colors hover:underline"
                          >
                            <span>Live</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
