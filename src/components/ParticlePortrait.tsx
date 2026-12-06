import { useEffect, useRef, useState } from 'react';
import { Image as ImageIcon, RotateCcw, Sparkles } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/profile';

interface ParticlePortraitProps {
  shouldAnimate: boolean;
}

interface Particle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

export function ParticlePortrait({ shouldAnimate }: ParticlePortraitProps) {
  const [mode, setMode] = useState<'photo' | 'particles'>('photo');
  const [dispersed, setDispersed] = useState(false);
  const [particlesReady, setParticlesReady] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hoverIntentTimerRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

  const dispersedRef = useRef(dispersed);
  dispersedRef.current = dispersed;

  const shouldAnimateRef = useRef(shouldAnimate);
  shouldAnimateRef.current = shouldAnimate;

  const showCanvas = shouldAnimate && mode === 'particles';

  useEffect(() => {
    return () => {
      if (hoverIntentTimerRef.current !== null) {
        window.clearTimeout(hoverIntentTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!showCanvas) {
      setParticlesReady(false);
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    let isVisible = true;

    const visObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    visObserver.observe(canvas);

    const img = new Image();
    img.src = DEVELOPER_PROFILE.portraitSrc;

    const buildParticles = () => {
      if (cancelled || !canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssWidth = canvas.clientWidth || 380;
      const cssHeight = canvas.clientHeight || 460;
      canvas.width = Math.floor(cssWidth * dpr);
      canvas.height = Math.floor(cssHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const step = cssWidth < 340 ? 5 : 4;
      const cols = Math.floor(cssWidth / step);
      const rows = Math.floor(cssHeight / step);

      const offscreen = document.createElement('canvas');
      offscreen.width = cols;
      offscreen.height = rows;
      const offCtx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!offCtx) return;

      const aspectCanvas = cols / rows;
      const aspectImg = img.naturalWidth / Math.max(1, img.naturalHeight);
      let sx = 0;
      let sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (aspectImg > aspectCanvas) {
        sw = img.naturalHeight * aspectCanvas;
        sx = (img.naturalWidth - sw) * 0.5;
      } else {
        sh = img.naturalWidth / aspectCanvas;
        sy = (img.naturalHeight - sh) * 0.12;
      }
      sx += sw * 0.03;
      sy += sh * 0.02;
      sw *= 0.94;
      sh *= 0.94;

      offCtx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const data = offCtx.getImageData(0, 0, cols, rows).data;

      const list: Particle[] = [];
      for (let py = 0; py < rows; py++) {
        for (let px = 0; px < cols; px++) {
          const idx = (py * cols + px) * 4;
          const lum = (0.2126 * data[idx] + 0.7152 * data[idx + 1] + 0.0722 * data[idx + 2]) / 255;

          // Keep subject silhouette crisp by omitting uniform bright studio margin
          if (lum > 0.84 && (px < cols * 0.18 || px > cols * 0.82 || py < rows * 0.14)) {
            continue;
          }

          const ox = px * step + step * 0.5;
          const oy = py * step + step * 0.5;
          const dotSize = Math.max(1.4, (1 - lum * 0.45) * (step * 0.88));

          const shade = Math.round(78 + lum * 165);
          const color =
            lum > 0.34 && lum < 0.64
              ? `rgb(${Math.min(242, shade + 22)}, ${shade + 6}, ${Math.max(40, shade - 18)})`
              : `rgb(${shade}, ${shade}, ${Math.max(40, shade - 4)})`;

          const initialBurst = dispersedRef.current;
          const angle = ((py * cols + px) * 2.39996) % (Math.PI * 2);
          const speed = initialBurst ? 4 + ((px + py) % 6) * 1.4 : 0;

          list.push({
            ox,
            oy,
            x: ox,
            y: oy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: dotSize,
            color,
          });
        }
      }
      particlesRef.current = list;
      setParticlesReady(true);
    };

    img.onload = () => {
      buildParticles();
    };

    const resizeObserver = new ResizeObserver(() => {
      if (img.complete && img.naturalWidth > 0) {
        buildParticles();
      }
    });
    resizeObserver.observe(canvas);

    const drawFrame = () => {
      rafId = requestAnimationFrame(drawFrame);
      if (!isVisible || !shouldAnimateRef.current) return;

      const cssWidth = canvas.clientWidth || 380;
      const cssHeight = canvas.clientHeight || 460;
      ctx.clearRect(0, 0, cssWidth, cssHeight);

      const particles = particlesRef.current;
      const ptr = pointerRef.current;
      const isDispersed = dispersedRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (isDispersed) {
          const driftX = Math.sin(i * 1.7 + p.oy * 0.03) * 0.45;
          const driftY = Math.cos(i * 1.3 + p.ox * 0.03) * 0.45;
          p.vx += driftX * 0.14;
          p.vy += driftY * 0.14;
        } else {
          p.vx += (p.ox - p.x) * 0.095;
          p.vy += (p.oy - p.y) * 0.095;
        }

        if (ptr.active) {
          const dx = p.x - ptr.x;
          const dy = p.y - ptr.y;
          const distSq = dx * dx + dy * dy;
          const radius = 84;
          if (distSq < radius * radius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = ((radius - dist) / radius) * 3.8;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size * 0.5, p.y - p.size * 0.5, p.size, p.size);
      }
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      visObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, [showCanvas]);

  const triggerDisintegrate = () => {
    if (!shouldAnimate) return;
    if (mode !== 'particles') {
      setMode('particles');
      setDispersed(true);
      return;
    }
    const next = !dispersed;
    setDispersed(next);
    const particles = particlesRef.current;
    if (next) {
      for (let i = 0; i < particles.length; i++) {
        const angle = (i * 2.39996) % (Math.PI * 2);
        const speed = 3 + (i % 7) * 1.1;
        particles[i].vx += Math.cos(angle) * speed;
        particles[i].vy += Math.sin(angle) * speed;
      }
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--bg-deep)]">
        {/* Keep studio photo rendered underneath until sampled particles are ready */}
        <img
          src={DEVELOPER_PROFILE.portraitSrc}
          alt={DEVELOPER_PROFILE.portraitAlt}
          onPointerEnter={() => {
            if (!shouldAnimate || showCanvas) return;
            if (hoverIntentTimerRef.current !== null) {
              window.clearTimeout(hoverIntentTimerRef.current);
            }
            hoverIntentTimerRef.current = window.setTimeout(() => {
              hoverIntentTimerRef.current = null;
              setDispersed(false);
              setMode('particles');
            }, 200);
          }}
          onPointerLeave={() => {
            if (hoverIntentTimerRef.current !== null) {
              window.clearTimeout(hoverIntentTimerRef.current);
              hoverIntentTimerRef.current = null;
            }
          }}
          className={`h-full w-full scale-[1.06] object-cover object-[50%_15%] transition-opacity duration-200 ${
            showCanvas && particlesReady ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        />

        {showCanvas && (
          <canvas
            ref={canvasRef}
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              pointerRef.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
                active: true,
              };
            }}
            onPointerLeave={() => {
              pointerRef.current.active = false;
            }}
            onClick={triggerDisintegrate}
            aria-label="Interactive particle portrait of Prasad Gaikawada. Hover to repel particles or click to scatter and reform."
            className={`absolute inset-0 h-full w-full cursor-pointer transition-opacity duration-200 ${
              particlesReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#090a0c] to-transparent" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3">
        <div>
          <p className="text-sm font-medium text-[var(--text-primary)]">{DEVELOPER_PROFILE.name}</p>
          <p className="text-xs text-[var(--text-muted)]">
            {!showCanvas
              ? shouldAnimate
                ? 'Hover or click Disintegrate'
                : 'Studio portrait'
              : dispersed
                ? 'Particles dispersed'
                : 'Hover to scatter · Click to explode'}
          </p>
        </div>

        {shouldAnimate && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={triggerDisintegrate}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-raised)] px-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
            >
              {dispersed && showCanvas ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                  <span>Reform</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                  <span>Disintegrate</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setDispersed(false);
                setMode((m) => (m === 'particles' ? 'photo' : 'particles'));
              }}
              aria-label={mode === 'particles' ? 'Switch to raw portrait photo' : 'Switch to particle mode'}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-deep)] px-2.5 text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{mode === 'particles' ? 'Photo' : 'Particles'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
