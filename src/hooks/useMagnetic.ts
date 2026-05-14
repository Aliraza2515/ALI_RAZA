'use client';

import { useEffect, useRef } from 'react';

interface Options {
  strength?: number;
  scale?: number;
}

export function useMagnetic<T extends HTMLElement>({ strength = 0.35, scale = 1.03 }: Options = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(hover: none)').matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    function loop() {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      el!.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${tx === 0 && ty === 0 ? 1 : scale})`;
      raf = requestAnimationFrame(loop);
    }

    function onMove(e: MouseEvent) {
      const rect = el!.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      tx = x * strength;
      ty = y * strength;
    }
    function onLeave() {
      tx = 0;
      ty = 0;
    }

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [strength, scale]);

  return ref;
}
