'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger, registerGsap } from '@/lib/gsap';

export function useLenis() {
  useEffect(() => {
    registerGsap();

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const id = requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);

    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
}
