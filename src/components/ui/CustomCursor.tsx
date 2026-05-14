'use client';

import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(hover: none)').matches) return;
    setEnabled(true);

    let dx = 0, dy = 0, rx = 0, ry = 0;
    let mouseX = 0, mouseY = 0;
    let raf = 0;
    let hovered = false;

    function move(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }
    function over(e: MouseEvent) {
      const t = e.target as HTMLElement;
      hovered = !!t.closest('a, button, [data-cursor="hover"]');
      ring.current?.classList.toggle('is-hover', hovered);
    }

    function loop() {
      dx += (mouseX - dx) * 0.55;
      dy += (mouseY - dy) * 0.55;
      rx += (mouseX - rx) * 0.18;
      ry += (mouseY - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${dx}px,${dy}px,0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mouseover', over);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-5 -mt-5 h-10 w-10 rounded-full border border-accent/60 mix-blend-difference transition-[width,height,border-color] duration-300 ease-out [&.is-hover]:h-16 [&.is-hover]:w-16 [&.is-hover]:-ml-8 [&.is-hover]:-mt-8 [&.is-hover]:border-accent-cyan/70"
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgba(124,92,255,0.9)] mix-blend-difference"
      />
    </>
  );
}
