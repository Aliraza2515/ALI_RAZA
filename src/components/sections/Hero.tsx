'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap, registerGsap } from '@/lib/gsap';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { SITE } from '@/lib/constants';
import { FiArrowRight, FiDownload, FiMail } from 'react-icons/fi';

const HeroScene = dynamic(() => import('@/components/three/HeroScene').then((m) => m.HeroScene), {
  ssr: false,
});

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.set('[data-hero-eyebrow], [data-hero-sub], [data-hero-cta], [data-hero-meta]', { opacity: 0 });
      gsap.set('[data-hero-title] .line', { yPercent: 110, opacity: 0 });

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 1.6 });
      tl.to('[data-hero-eyebrow]', { y: 0, opacity: 1, duration: 0.9 })
        .to('[data-hero-title] .line', { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.08 }, '<0.05')
        .to('[data-hero-sub]', { y: 0, opacity: 1, duration: 0.9 }, '<0.2')
        .to('[data-hero-cta]', { y: 0, opacity: 1, duration: 0.8 }, '<0.1')
        .to('[data-hero-meta]', { y: 0, opacity: 1, duration: 0.8 }, '<0.05');

      gsap.to('[data-hero-parallax]', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={root}
      className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden"
    >
      <div data-hero-parallax className="absolute inset-0 -z-10">
        <HeroScene />
      </div>

      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-fade" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60vh] bg-gradient-to-b from-bg via-bg/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[40vh] bg-gradient-to-t from-bg via-bg/70 to-transparent" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-6 pt-32 md:pt-40">
        <span
          data-hero-eyebrow
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
          Available for new work · {SITE.location.split('·')[0].trim()}
        </span>

        <h1
          data-hero-title
          className="font-display text-[clamp(2.5rem,8vw,7rem)] font-bold leading-[0.95] tracking-[-0.04em] text-ink"
        >
          <span className="block overflow-hidden">
            <span className="line inline-block">Crafting</span>
          </span>
          <span className="block overflow-hidden">
            <span className="line inline-block">
              <span className="bg-gradient-to-r from-accent via-accent-cyan to-accent-pink bg-clip-text text-transparent">
                scalable systems
              </span>
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="line inline-block">with cinematic UX.</span>
          </span>
        </h1>

        <p
          data-hero-sub
          className="max-w-xl text-pretty text-base leading-relaxed text-ink-muted md:text-lg"
        >
          Full-stack developer with 3+ years building production-grade web apps — React & Next.js on the front,
          NestJS microservices and RabbitMQ on the back. Backend-focused. Detail-obsessed.
        </p>

        <div className="flex flex-wrap items-center gap-3" data-hero-cta>
          <MagneticButton as="a" href="#projects" icon={<FiArrowRight />}>
            View Projects
          </MagneticButton>
          <MagneticButton as="a" href={SITE.resume} download variant="ghost" icon={<FiDownload />}>
            Download Resume
          </MagneticButton>
          <MagneticButton as="a" href="#contact" variant="outline" icon={<FiMail />}>
            Contact Me
          </MagneticButton>
        </div>

        <div
          data-hero-meta
          className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint"
        >
          <span>React · Next.js</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span>NestJS · Node</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span>RabbitMQ · MongoDB</span>
          <span className="h-1 w-1 rounded-full bg-white/20" />
          <span>Three.js</span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-faint"
      >
        <span className="inline-block animate-bounce">↓</span> Scroll
      </motion.div>
    </section>
  );
}
