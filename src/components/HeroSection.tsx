import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Eye, Layers, Mail } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/profile';

const HeroWorkbench3D = lazy(() =>
  import('./HeroWorkbench3D').then((mod) => ({ default: mod.HeroWorkbench3D }))
);

function DelayedWorkbenchFallback() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), 300);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) {
    return <div className="h-full w-full bg-[var(--bg-deep)]" aria-hidden="true" />;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="workbench-grid flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
    >
      <div className="h-16 w-16 rounded-xl border border-[var(--accent)]/40 bg-[var(--bg-card)]" />
      <span className="font-mono-tech text-xs text-[var(--text-muted)]">
        Initializing 3D workbench…
      </span>
    </div>
  );
}

interface HeroSectionProps {
  shouldAnimate: boolean;
}

export function HeroSection({ shouldAnimate }: HeroSectionProps) {
  const [pulseCount, setPulseCount] = useState(0);
  const [xrayLocked, setXrayLocked] = useState(false);

  // Liquid Cursor Reveal physics state (kept in refs to avoid React re-renders per frame)
  const panelRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: 220, y: 110, r: 0 });
  const currentPos = useRef({ x: 220, y: 110, r: 0 });

  useEffect(() => {
    const panel = panelRef.current;
    const overlay = overlayRef.current;
    if (!panel || !overlay) return;

    if (xrayLocked) {
      overlay.style.clipPath = 'circle(150% at 50% 50%)';
      return;
    }

    if (!shouldAnimate) {
      overlay.style.clipPath = 'circle(0px at 50% 50%)';
      return;
    }

    let rafId = 0;
    const tick = () => {
      const c = currentPos.current;
      const t = targetPos.current;
      c.x += (t.x - c.x) * 0.18;
      c.y += (t.y - c.y) * 0.18;
      c.r += (t.r - c.r) * 0.15;

      overlay.style.clipPath = `circle(${c.r.toFixed(1)}px at ${c.x.toFixed(1)}px ${c.y.toFixed(1)}px)`;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const onPointerMove = (e: PointerEvent) => {
      const rect = panel.getBoundingClientRect();
      targetPos.current.x = e.clientX - rect.left;
      targetPos.current.y = e.clientY - rect.top;
      targetPos.current.r = 128;
    };

    const onPointerLeave = () => {
      targetPos.current.r = 0;
    };

    panel.addEventListener('pointermove', onPointerMove);
    panel.addEventListener('pointerleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      panel.removeEventListener('pointermove', onPointerMove);
      panel.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [shouldAnimate, xrayLocked]);

  return (
    <section
      id="top"
      className="workbench-grid border-b border-[var(--border-subtle)] bg-[var(--bg-page)]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left editorial column (7 cols) */}
        <div className="lg:col-span-7">
          <p className="mb-4 text-sm font-medium text-[var(--accent-ink)]">
            {DEVELOPER_PROFILE.name} — {DEVELOPER_PROFILE.roleSummary}
          </p>

          <h1 className="font-display text-4xl leading-[1.06] font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
            {DEVELOPER_PROFILE.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {DEVELOPER_PROFILE.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent)] px-5 text-sm font-semibold text-[var(--accent-on)] transition-transform duration-150 hover:brightness-105 active:scale-[0.97]"
            >
              <span>Explore projects</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-raised)] px-5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-hover)]"
            >
              <Mail className="h-4 w-4 text-[var(--text-secondary)]" strokeWidth={1.75} aria-hidden="true" />
              <span>Contact me</span>
            </a>
          </div>

          {/* Interactive Liquid Cursor Reveal Workbench Spec Card */}
          <div className="mt-10 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] px-5 py-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
                <Layers className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                <span>Hover lens to reveal hardware &amp; agent schematics</span>
              </div>

              <button
                type="button"
                onClick={() => setXrayLocked((v) => !v)}
                aria-pressed={xrayLocked}
                className="inline-flex min-h-[32px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-raised)] px-3 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
              >
                <Eye className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                <span>{xrayLocked ? 'Hide schematic' : 'Inspect schematic'}</span>
              </button>
            </div>

            <div ref={panelRef} className="relative px-5 py-4">
              {/* Base layer: plain verified summary */}
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {DEVELOPER_PROFILE.scopeStrip}
              </p>

              {/* Revealed Liquid Cursor Layer */}
              <div
                ref={overlayRef}
                aria-hidden={!xrayLocked}
                style={{ clipPath: 'circle(0px at 50% 50%)' }}
                className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center bg-[#18130c] px-5 py-3 text-xs ring-1 ring-inset ring-[var(--accent)]/40"
              >
                <div className="font-mono-tech grid grid-cols-1 gap-1.5 text-[var(--accent-ink)] sm:grid-cols-2">
                  <span>MCU: ESP32-WROOM · ESP-NOW / Serial 9600</span>
                  <span>ANDROID: SensorFusionValidator (40-win gait)</span>
                  <span>AGENT: ThinkSearch SSE + SSRF IP Guard</span>
                  <span>WEBGL: Three.js + Web Audio · Impulse #{pulseCount}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 3D Centerpiece column (5 cols) */}
        <div className="lg:col-span-5">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-deep)]">
            <Suspense fallback={<DelayedWorkbenchFallback />}>
              <HeroWorkbench3D
                shouldAnimate={shouldAnimate}
                onPulse={(count) => setPulseCount(count)}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
