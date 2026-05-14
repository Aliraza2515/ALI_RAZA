'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, registerGsap } from '@/lib/gsap';

interface Options {
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  start?: string;
  selector?: string;
}

export function useReveal<T extends HTMLElement>({
  y = 40,
  duration = 1,
  stagger = 0.08,
  delay = 0,
  start = 'top 85%',
  selector = '[data-reveal]',
}: Options = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;

    const targets = el.querySelectorAll(selector);
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration,
          delay,
          stagger,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start, once: true },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [y, duration, stagger, delay, start, selector]);

  return ref;
}
