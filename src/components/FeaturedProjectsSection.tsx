import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  ExternalLink,
  FlipHorizontal2,
  Maximize2,
} from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/projects';

interface FeaturedProjectsSectionProps {
  shouldAnimate: boolean;
  onSelectProject: (project: ProjectItem) => void;
}

export function FeaturedProjectsSection({
  shouldAnimate,
  onSelectProject,
}: FeaturedProjectsSectionProps) {
  const [visualStep, setVisualStep] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragAngleOffset, setDragAngleOffset] = useState(0);

  const count = FEATURED_PROJECTS.length;
  const activeIndex = ((visualStep % count) + count) % count;
  const activeProject = FEATURED_PROJECTS[activeIndex];
  const stepAngle = 360 / count;

  const mobileStripRef = useRef<HTMLDivElement | null>(null);
  const programmaticScrollUntilRef = useRef(0);
  const dragStateRef = useRef<{
    startX: number;
    lastX: number;
    lastTime: number;
    velocity: number;
    moved: number;
  } | null>(null);
  const suppressFaceClickRef = useRef(false);

  const scrollMobileTo = (index: number) => {
    const strip = mobileStripRef.current;
    if (!strip) return;
    const targetCard = strip.children[index] as HTMLElement | undefined;
    if (!targetCard) return;
    programmaticScrollUntilRef.current = performance.now() + 500;
    strip.scrollTo({
      left: targetCard.offsetLeft - 16,
      behavior: shouldAnimate ? 'smooth' : 'auto',
    });
  };

  const stepBy = (delta: number) => {
    if (delta === 0) return;
    setVisualStep((prev) => {
      const nextStep = prev + delta;
      const nextIndex = ((nextStep % count) + count) % count;
      scrollMobileTo(nextIndex);
      return nextStep;
    });
    setFlipped(false);
  };

  const goTo = (targetIndex: number) => {
    const normalized = ((targetIndex % count) + count) % count;
    let delta = ((normalized - activeIndex) % count + count) % count;
    if (delta > count / 2) delta -= count;
    if (delta === 0) return;
    stepBy(delta);
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const now = performance.now();
    dragStateRef.current = {
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: now,
      velocity: 0,
      moved: 0,
    };
    suppressFaceClickRef.current = false;
    setIsDragging(true);
    setDragAngleOffset(0);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag) return;
    const now = performance.now();
    const dt = Math.max(1, now - drag.lastTime);
    drag.velocity = (e.clientX - drag.lastX) / dt;
    drag.lastX = e.clientX;
    drag.lastTime = now;

    const totalDx = e.clientX - drag.startX;
    drag.moved = Math.max(drag.moved, Math.abs(totalDx));
    if (drag.moved > 8) {
      suppressFaceClickRef.current = true;
    }
    setDragAngleOffset(totalDx * 0.22);
  };

  const finishStageDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag) return;
    dragStateRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const totalDx = e.clientX - drag.startX;
    const projected = totalDx + drag.velocity * 140;
    setIsDragging(false);
    setDragAngleOffset(0);

    if (Math.abs(projected) > 36) {
      const steps = Math.max(1, Math.min(2, Math.round(Math.abs(projected) / 170)));
      stepBy(projected < 0 ? steps : -steps);
    }

    window.setTimeout(() => {
      suppressFaceClickRef.current = false;
    }, 60);
  };

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-deep)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
              Featured Systems
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              Six flagship engineering builds spanning autonomous AI search, Three.js audio synthesis, desktop state management, Kotlin sensor fusion, commercial POS, and ESP32 IoT telemetry.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous featured project"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="font-mono-tech tabular-nums px-2 text-xs text-[var(--text-secondary)]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next featured project"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3D Cylinder Carousel Stage (Desktop/Tablet) + Visual Selector Strip */}
        <div
          className="relative mb-10 hidden overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#0b0d10] bg-[radial-gradient(ellipse_at_center,rgba(229,154,60,0.09)_0%,transparent_68%)] py-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] md:block"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              stepBy(1);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              stepBy(-1);
            }
          }}
        >
          <div
            role="region"
            aria-label="3D featured project cylinder carousel. Drag horizontally or use arrow keys."
            tabIndex={0}
            onPointerDown={handleStagePointerDown}
            onPointerMove={handleStagePointerMove}
            onPointerUp={finishStageDrag}
            onPointerCancel={finishStageDrag}
            className="mx-auto flex h-[264px] w-full cursor-grab items-center justify-center select-none focus:outline-none active:cursor-grabbing"
            style={{ perspective: '1380px', touchAction: 'pan-y' }}
          >
            <div
              className="relative h-[214px] w-[274px]"
              style={{
                transformStyle: 'preserve-3d',
                transform: `translateZ(-340px) rotateY(${-visualStep * stepAngle + dragAngleOffset}deg)`,
                transition:
                  shouldAnimate && !isDragging
                    ? 'transform 540ms cubic-bezier(0.32, 0.72, 0, 1)'
                    : 'none',
              }}
            >
              {FEATURED_PROJECTS.map((project, index) => {
                const isSelected = index === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => {
                      if (suppressFaceClickRef.current) return;
                      goTo(index);
                    }}
                    aria-pressed={isSelected}
                    style={{
                      transform: `rotateY(${index * stepAngle}deg) translateZ(340px)`,
                      backfaceVisibility: 'hidden',
                    }}
                    className={`group absolute inset-0 flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 ${
                      isSelected
                        ? 'border-[var(--accent)] bg-[var(--bg-raised)] text-[var(--text-primary)] shadow-[0_22px_50px_rgba(0,0,0,0.72),0_0_0_1px_rgba(229,154,60,0.35)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-card)]/90 text-[var(--text-secondary)] opacity-85 hover:border-[var(--border-hover)] hover:opacity-100'
                    }`}
                  >
                    <div className="relative h-[116px] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-deep)]">
                      <img
                        src={project.visual.src}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14171c]/80 via-transparent to-transparent" />
                      <span className="font-mono-tech tabular-nums absolute top-2 right-2 rounded bg-[#090a0c]/85 px-1.5 py-0.5 text-[10px] text-[var(--text-secondary)] ring-1 ring-white/10">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-3.5">
                      <div>
                        <span className="font-mono-tech block truncate text-[10px] uppercase tracking-wider text-[var(--accent-ink)]">
                          {project.category}
                        </span>
                        <h3 className="mt-0.5 truncate text-sm font-semibold text-[var(--text-primary)]">
                          {project.title}
                        </h3>
                      </div>
                      <p className="line-clamp-1 text-[11px] text-[var(--text-secondary)]">
                        {project.tagline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between px-6">
            <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
              Drag, click, or press ← / →
            </span>
            <div className="flex items-center gap-2">
              {FEATURED_PROJECTS.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Select ${project.title}`}
                  className={`h-2 rounded-xs transition-all duration-200 ${
                    idx === activeIndex
                      ? 'w-7 bg-[var(--accent)]'
                      : 'w-2 bg-[var(--border-hover)] hover:bg-[var(--text-muted)]'
                  }`}
                />
              ))}
            </div>
            <span className="font-mono-tech text-[11px] text-[var(--text-muted)]" aria-hidden="true">
              6 builds
            </span>
          </div>
        </div>

        {/* Mobile Scroll-Snap Horizontal Card Carousel (< md) */}
        <div
          ref={mobileStripRef}
          onScroll={(e) => {
            if (performance.now() < programmaticScrollUntilRef.current) return;
            const container = e.currentTarget;
            const children = Array.from(container.children) as HTMLElement[];
            if (children.length === 0) return;
            const center = container.scrollLeft + container.clientWidth * 0.35;
            let closest = activeIndex;
            let bestDist = Infinity;
            children.forEach((child, idx) => {
              const dist = Math.abs(child.offsetLeft - center + child.clientWidth * 0.25);
              if (dist < bestDist) {
                bestDist = dist;
                closest = idx;
              }
            });
            if (closest !== activeIndex) {
              setVisualStep((prev) => {
                let delta = ((closest - activeIndex) % count + count) % count;
                if (delta > count / 2) delta -= count;
                return prev + delta;
              });
              setFlipped(false);
            }
          }}
          role="region"
          aria-label="Featured projects horizontal carousel"
          className="no-scrollbar mb-6 -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:hidden"
        >
          {FEATURED_PROJECTS.map((project, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => {
                  goTo(idx);
                  scrollMobileTo(idx);
                }}
                aria-pressed={selected}
                className={`flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border text-left transition-colors ${
                  selected
                    ? 'border-[var(--accent)] bg-[var(--bg-raised)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-card)]'
                }`}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-deep)]">
                  <img
                    src={project.visual.src}
                    alt={project.visual.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="font-mono-tech tabular-nums absolute top-2 right-2 rounded bg-[#090a0c]/85 px-2 py-0.5 text-[10px] text-[var(--text-secondary)]">
                    0{idx + 1}
                  </span>
                </div>
                <div className="p-3.5">
                  <span className="font-mono-tech text-[11px] text-[var(--accent-ink)]">
                    {project.category}
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {project.title}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-[var(--text-secondary)]">
                    {project.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Spotlight Showcase: Clip-Path Visual + 3D Product Flip Spec Card */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Clickable Visual frame with Clip-Path Reveal */}
          <button
            type="button"
            onClick={() => onSelectProject(activeProject)}
            aria-label={`Open ${activeProject.title} case study`}
            className="group relative flex min-h-[280px] cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-left shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-200 hover:border-[var(--accent)]/60 focus:outline-none lg:col-span-6 lg:min-h-[380px]"
          >
            <div
              key={activeProject.id}
              className="clip-reveal clip-reveal-animate relative h-full w-full overflow-hidden bg-[var(--bg-deep)]"
            >
              <img
                src={activeProject.visual.src}
                alt={activeProject.visual.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090a0c]/85 via-transparent to-[#090a0c]/20" />
              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                <span className="font-mono-tech rounded bg-[#090a0c]/90 px-2.5 py-1 text-[11px] text-[var(--text-secondary)] ring-1 ring-white/10">
                  {activeProject.visual.accentLabel}
                </span>
                <span className="font-mono-tech inline-flex items-center gap-1 rounded bg-[var(--accent)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-on)] opacity-90 transition-opacity group-hover:opacity-100">
                  <span>Open case study</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </div>
          </button>

          {/* 3D Product Flip Detail Card */}
          <div className="flip-scene lg:col-span-6">
            <div
              className="flip-card grid min-h-[380px] w-full grid-cols-1"
              data-flipped={flipped ? 'true' : 'false'}
            >
              {/* Front Face: Summary & Actions */}
              <div
                aria-hidden={flipped}
                {...(flipped ? { inert: true } : {})}
                className={`flip-face col-start-1 row-start-1 flex h-full min-h-[380px] flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:p-7 ${
                  flipped && !shouldAnimate ? 'pointer-events-none opacity-0' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech rounded bg-[var(--bg-raised)] px-2.5 py-1 text-xs text-[var(--accent-ink)]">
                      {activeProject.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => setFlipped(true)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-raised)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
                    >
                      <FlipHorizontal2 className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                      <span>Flip for architecture</span>
                    </button>
                  </div>

                  <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {activeProject.summary}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {activeProject.stack.map((item) => (
                      <li
                        key={item}
                        className="rounded border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectProject(activeProject)}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-on)] transition-transform duration-150 active:scale-[0.97]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open case study</span>
                  </button>

                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-raised)] px-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                    </a>
                  )}

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-raised)] px-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
                    >
                      <span>Live demo</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Back Face: Architecture & Challenges Solved */}
              <div
                aria-hidden={!flipped}
                {...(!flipped ? { inert: true } : {})}
                className={`flip-face flip-face--back col-start-1 row-start-1 flex h-full min-h-[380px] flex-col justify-between rounded-2xl border border-[var(--accent)]/40 bg-[var(--bg-card)] p-6 sm:p-7 ${
                  !flipped && !shouldAnimate ? 'pointer-events-none opacity-0' : ''
                }`}
                style={!shouldAnimate && flipped ? { transform: 'none' } : undefined}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent-ink)]">
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                      <span>Architecture &amp; Engineering Notes</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFlipped(false)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-raised)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
                    >
                      <FlipHorizontal2 className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                      <span>Show overview</span>
                    </button>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-[var(--text-secondary)]">
                    {activeProject.architecture.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="font-mono-tech text-[var(--accent-ink)]" aria-hidden="true">
                          —
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5">
                    <p className="text-xs font-medium text-[var(--text-primary)]">
                      Key engineering challenge solved
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                      {activeProject.challengesSolved}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <span className="font-mono-tech text-xs text-[var(--text-muted)]">
                    {activeProject.codeReference}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProject(activeProject)}
                    className="text-xs font-medium text-[var(--accent-ink)] underline-offset-4 hover:underline"
                  >
                    Full details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
