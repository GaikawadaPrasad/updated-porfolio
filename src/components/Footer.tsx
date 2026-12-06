import { useEffect, useRef } from 'react';
import { DEVELOPER_PROFILE } from '../data/profile';

interface FooterProps {
  shouldAnimate: boolean;
}

export function Footer({ shouldAnimate }: FooterProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldAnimateRef = useRef(shouldAnimate);
  shouldAnimateRef.current = shouldAnimate;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let phase = 0;
    let isVisible = true;

    const visObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    visObserver.observe(canvas);

    const drawSignal = (t: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 640;
      const h = canvas.clientHeight || 64;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Baseline reference rule
      ctx.strokeStyle = 'rgba(242, 241, 237, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.5);
      ctx.lineTo(w, h * 0.5);
      ctx.stroke();

      // Dual harmonic telemetry trace
      ctx.strokeStyle = '#e59a3c';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      const samples = 120;
      for (let i = 0; i <= samples; i++) {
        const x = (i / samples) * w;
        const norm = i / samples;
        const envelope = Math.sin(norm * Math.PI);
        const y =
          h * 0.5 +
          Math.sin(norm * 14 + t) * 14 * envelope +
          Math.cos(norm * 29 - t * 1.4) * 5 * envelope;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    drawSignal(0);

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      if (!isVisible || !shouldAnimateRef.current) return;
      phase += 0.03;
      drawSignal(phase);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      visObserver.disconnect();
    };
  }, []);

  return (
    <footer className="bg-[var(--bg-deep)] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-3">
          <div className="mb-1 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span className="font-mono-tech">PG // TELEMETRY TRACE</span>
            <span>Built with React, TypeScript &amp; Three.js</span>
          </div>
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="h-14 w-full"
          />
        </div>

        <div className="flex flex-col justify-between gap-6 border-t border-[var(--border-subtle)] pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {DEVELOPER_PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {DEVELOPER_PROFILE.email}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--text-secondary)]">
            <a href="#projects" className="hover:text-[var(--text-primary)]">
              Featured
            </a>
            <a href="#archive" className="hover:text-[var(--text-primary)]">
              Archive
            </a>
            <a href="#skills" className="hover:text-[var(--text-primary)]">
              Skills
            </a>
            <a href="#about" className="hover:text-[var(--text-primary)]">
              About
            </a>
            <a href="#journey" className="hover:text-[var(--text-primary)]">
              Journey
            </a>
            <a href="#contact" className="hover:text-[var(--text-primary)]">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
