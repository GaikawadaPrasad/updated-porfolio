import { useEffect, useState } from 'react';

export interface MotionPreference {
  prefersReduced: boolean;
  motionPaused: boolean;
  shouldAnimate: boolean;
  toggleMotionPaused: () => void;
}

/**
 * Tracks OS `prefers-reduced-motion` alongside a user-triggered pause state
 * so continuous 3D/canvas loops can be halted cleanly (WCAG 2.2.2).
 */
export function useMotionPreference(): MotionPreference {
  const [prefersReduced, setPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [motionPaused, setMotionPaused] = useState<boolean>(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const shouldAnimate = !prefersReduced && !motionPaused;

  useEffect(() => {
    document.documentElement.dataset.motionPaused = String(!shouldAnimate);
  }, [shouldAnimate]);

  return {
    prefersReduced,
    motionPaused,
    shouldAnimate,
    toggleMotionPaused: () => setMotionPaused((prev) => !prev),
  };
}
