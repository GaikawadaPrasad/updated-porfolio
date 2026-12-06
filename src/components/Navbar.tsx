import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Pause, Play, X } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/profile';

interface NavbarProps {
  shouldAnimate: boolean;
  prefersReduced: boolean;
  onToggleMotion: () => void;
}

const NAV_ITEMS = [
  { href: '#projects', label: 'Featured' },
  { href: '#archive', label: 'Archive' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ shouldAnimate, prefersReduced, onToggleMotion }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const headerRef = useRef<HTMLElement | null>(null);
  const drawerSwipeStartYRef = useRef<number | null>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navTransition = shouldAnimate
    ? { duration: 0.2, ease: [0.32, 0.72, 0, 1] as const }
    : { duration: 0 };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#0e1013]/92 backdrop-blur-md"
    >
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only fixed top-3 left-3 z-50 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-on)]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex min-h-[40px] items-center gap-2.5 text-base font-semibold tracking-tight text-[var(--text-primary)]"
        >
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 rounded-xs bg-[var(--accent)]"
          />
          <span>{DEVELOPER_PROFILE.brandMark}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative inline-flex min-h-[36px] items-center rounded-md px-3 text-sm transition-colors duration-150 ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={navTransition}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md bg-[var(--bg-raised)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {!prefersReduced && (
            <>
              <span
                aria-hidden="true"
                className="mr-1 hidden h-4 w-px bg-[var(--border-subtle)] md:inline-block"
              />
              <button
                type="button"
                onClick={onToggleMotion}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
              >
                {shouldAnimate ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[var(--accent-ink)]" strokeWidth={1.75} aria-hidden="true" />
                    <span>Pause motion</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-[var(--accent-ink)]" strokeWidth={1.75} aria-hidden="true" />
                    <span>Play motion</span>
                  </>
                )}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle page reading-progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full overflow-hidden bg-transparent"
      >
        <div
          style={{ transform: `scaleX(${scrollProgress})` }}
          className="h-full origin-left bg-[var(--accent)]/85 transition-transform duration-75"
        />
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile"
            initial={shouldAnimate ? { opacity: 0, height: 0 } : false}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldAnimate ? { opacity: 0, height: 0 } : undefined}
            transition={navTransition}
            onPointerDown={(e) => {
              drawerSwipeStartYRef.current = e.clientY;
            }}
            onPointerUp={(e) => {
              if (drawerSwipeStartYRef.current === null) return;
              const dy = e.clientY - drawerSwipeStartYRef.current;
              drawerSwipeStartYRef.current = null;
              if (dy < -36) setMobileOpen(false);
            }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-deep)] px-4 md:hidden"
          >
            <ul className="flex flex-col gap-1 py-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
