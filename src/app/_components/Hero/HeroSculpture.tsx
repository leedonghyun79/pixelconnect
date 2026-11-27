'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import styles from './Hero.module.css';

export default function HeroSculpture({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const hero = element?.closest('section');
    if (!element || !hero) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      element.style.setProperty('--tilt-x', '0deg');
      element.style.setProperty('--tilt-y', '0deg');
    };

    const update = () => {
      frame = 0;
      const bounds = hero.getBoundingClientRect();
      const x = Math.max(-.5, Math.min(.5, (pointerX - bounds.left) / bounds.width - .5));
      const y = Math.max(-.5, Math.min(.5, (pointerY - bounds.top) / bounds.height - .5));
      element.style.setProperty('--tilt-x', `${(-y * 6).toFixed(2)}deg`);
      element.style.setProperty('--tilt-y', `${(x * 8).toFixed(2)}deg`);
    };

    const move = (event: PointerEvent) => {
      if (reducedMotion.matches || !finePointer.matches || event.pointerType !== 'mouse') return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };

    hero.addEventListener('pointermove', move, { passive: true });
    hero.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    reducedMotion.addEventListener('change', reset);
    finePointer.addEventListener('change', reset);

    return () => {
      reset();
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      reducedMotion.removeEventListener('change', reset);
      finePointer.removeEventListener('change', reset);
    };
  }, []);

  return <div ref={ref} className={styles.tilt} data-hero-tilt="">{children}</div>;
}
