import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Mail, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  shouldAnimate: boolean;
  positionLabel?: string;
  onPrevious?: () => void;
  onNext?: () => void;
  onInquire?: (project: ProjectItem) => void;
  onClose: () => void;
}

export function ProjectModal({
  project,
  shouldAnimate,
  positionLabel,
  onPrevious,
  onNext,
  onInquire,
  onClose,
}: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);
  const galleryTrackRef = useRef<HTMLDivElement | null>(null);
  const programmaticGalleryScrollUntilRef = useRef(0);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [pullY, setPullY] = useState(0);
  const [isPulling, setIsPulling] = useState(false);
  const pullStateRef = useRef<{
    startY: number;
    lastY: number;
    lastTime: number;
    velocityY: number;
  } | null>(null);

  useEffect(() => {
    setActiveImageIndex(0);
    setPullY(0);
    setIsPulling(false);
    scrollBodyRef.current?.scrollTo({ top: 0 });
    galleryTrackRef.current?.scrollTo({ left: 0 });

    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setPullY(0);
      setIsPulling(false);
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    // Fallback light-dismiss for browsers without native closedby support
    let removeLightDismiss: (() => void) | undefined;
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener('pointerdown', onPointerDown);
      dialog.addEventListener('pointerup', onPointerUp);
      removeLightDismiss = () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      removeLightDismiss?.();
    };
  }, [onClose]);

  const gallery =
    project?.gallery && project.gallery.length > 0
      ? project.gallery
      : project?.visual.src
        ? [{ src: project.visual.src, caption: project.visual.alt }]
        : null;

  const selectGalleryImage = (idx: number) => {
    setActiveImageIndex(idx);
    const track = galleryTrackRef.current;
    if (!track) return;
    programmaticGalleryScrollUntilRef.current = performance.now() + 450;
    track.scrollTo({
      left: idx * track.clientWidth,
      behavior: shouldAnimate ? 'smooth' : 'auto',
    });
  };

  const handleHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, form')) return;
    if ((scrollBodyRef.current?.scrollTop ?? 0) > 2) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pullStateRef.current = {
      startY: e.clientY,
      lastY: e.clientY,
      lastTime: performance.now(),
      velocityY: 0,
    };
    setIsPulling(true);
  };

  const handleHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const pull = pullStateRef.current;
    if (!pull) return;
    const now = performance.now();
    const dt = Math.max(1, now - pull.lastTime);
    pull.velocityY = (e.clientY - pull.lastY) / dt;
    pull.lastY = e.clientY;
    pull.lastTime = now;
    const dy = Math.max(0, e.clientY - pull.startY);
    setPullY(dy);
  };

  const handleHeaderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const pull = pullStateRef.current;
    if (!pull) return;
    pullStateRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const dy = Math.max(0, e.clientY - pull.startY);
    const projected = dy + pull.velocityY * 140;
    setIsPulling(false);
    if (projected > 90) {
      dialogRef.current?.close();
    } else {
      setPullY(0);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="project-modal-title"
      className="w-full"
    >
      {project && (
        <div
          ref={scrollBodyRef}
          style={{
            transform: pullY > 0 ? `translateY(${pullY}px)` : undefined,
            transition: isPulling || !shouldAnimate ? 'none' : 'transform 220ms cubic-bezier(0.32, 0.72, 0, 1)',
          }}
          className="max-h-[calc(100dvh-32px)] overflow-y-auto rounded-2xl border border-[var(--border-hover)] bg-[var(--bg-card)] text-[var(--text-primary)]"
        >
          {/* Sticky Header (supports downward fling-to-dismiss when at scroll top) */}
          <div
            onPointerDown={handleHeaderPointerDown}
            onPointerMove={handleHeaderPointerMove}
            onPointerUp={handleHeaderPointerUp}
            onPointerCancel={handleHeaderPointerUp}
            style={{ touchAction: 'none' }}
            className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-card)]/95 px-6 py-4 backdrop-blur-md"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono-tech text-[var(--accent-ink)]">{project.category}</span>
                <span className="text-[var(--text-muted)]">/</span>
                <span className="text-[var(--text-secondary)]">{project.status}</span>
                {positionLabel && (
                  <>
                    <span className="text-[var(--text-muted)]">·</span>
                    <span className="font-mono-tech tabular-nums text-[var(--text-muted)]">
                      {positionLabel}
                    </span>
                  </>
                )}
              </div>
              <h1 id="project-modal-title" className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                {project.title}
              </h1>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {onPrevious && onNext && (
                <div className="mr-1 flex items-center gap-1">
                  <button
                    type="button"
                    onClick={onPrevious}
                    aria-label="Previous project case study"
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next project case study"
                    className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}

              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Close project details"
                  autoFocus
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-raised)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-6 p-6">
            {/* Scroll-Snap Horizontal Gallery or Technical Blueprint */}
            {gallery ? (
              <div className="space-y-3">
                <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deep)]">
                  <div
                    ref={galleryTrackRef}
                    onScroll={(e) => {
                      if (performance.now() < programmaticGalleryScrollUntilRef.current) return;
                      const el = e.currentTarget;
                      if (el.clientWidth <= 0) return;
                      const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
                      if (nextIdx !== activeImageIndex && nextIdx >= 0 && nextIdx < gallery.length) {
                        setActiveImageIndex(nextIdx);
                      }
                    }}
                    className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
                  >
                    {gallery.map((item) => (
                      <figure key={item.src} className="w-full shrink-0 snap-start">
                        <img
                          src={item.src}
                          alt={item.caption}
                          className="max-h-[420px] w-full object-contain"
                        />
                        <figcaption className="border-t border-[var(--border-subtle)] px-4 py-2.5 text-xs text-[var(--text-secondary)]">
                          {item.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>

                {gallery.length > 1 && (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Project gallery images">
                      {gallery.map((item, idx) => (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => selectGalleryImage(idx)}
                          aria-pressed={idx === activeImageIndex}
                          className={`min-h-[34px] rounded-md border px-3 text-xs font-medium transition-colors ${
                            idx === activeImageIndex
                              ? 'border-[var(--accent)] bg-[var(--bg-raised)] text-[var(--text-primary)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          View {idx + 1}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          selectGalleryImage((activeImageIndex - 1 + gallery.length) % gallery.length)
                        }
                        aria-label="Previous gallery image"
                        className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => selectGalleryImage((activeImageIndex + 1) % gallery.length)}
                        aria-label="Next gallery image"
                        className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : null}

            {/* Overview */}
            <div>
              <h2 className="text-base font-semibold text-[var(--text-primary)]">Overview</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {project.description}
              </p>
            </div>

            {/* Key Features & Architecture */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5">
                <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                  Implemented Features
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="font-mono-tech text-[var(--accent-ink)]" aria-hidden="true">
                        ·
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5">
                <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                  Architecture &amp; Challenge Solved
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                  {project.architecture.map((arch) => (
                    <li key={arch} className="flex items-start gap-2">
                      <span className="font-mono-tech text-[var(--accent-ink)]" aria-hidden="true">
                        —
                      </span>
                      <span>{arch}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.challengesSolved}
                </p>
              </div>
            </div>

            {/* Stack & Links */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3">
                {onInquire && (
                  <button
                    type="button"
                    onClick={() => onInquire(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                  >
                    <Mail className="h-4 w-4 text-[var(--accent-ink)]" aria-hidden="true" />
                    <span>Ask about build</span>
                  </button>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-raised)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
                  >
                    <span>GitHub repository</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 text-sm font-semibold text-[var(--accent-on)]"
                  >
                    <span>Open live demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
