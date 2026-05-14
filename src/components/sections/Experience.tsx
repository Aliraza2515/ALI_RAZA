'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap, registerGsap } from '@/lib/gsap';
import { EXPERIENCE, EDUCATION } from '@/data/experience';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-line]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top',
          scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 80%', scrub: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative mx-auto w-full max-w-5xl px-6 py-32 md:py-40">
      <SectionHeading
        eyebrow="Career"
        title="A timeline of shipped systems."
      />

      <div ref={ref} className="relative mt-16 pl-8 md:pl-12">
        <div className="absolute left-2 top-2 h-full w-px bg-white/10 md:left-4">
          <div
            data-line
            className="h-full w-px bg-gradient-to-b from-accent via-accent-cyan to-accent-pink"
            style={{ transformOrigin: 'top' }}
          />
        </div>

        <div className="flex flex-col gap-10">
          {EXPERIENCE.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="relative"
            >
              <span
                className="absolute -left-[26px] top-3 h-3 w-3 rounded-full border border-accent/60 bg-bg shadow-[0_0_18px_rgba(124,92,255,0.7)] md:-left-[34px]"
                aria-hidden
              />
              <GlassCard glow className="p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-ink md:text-2xl">
                    {e.role} · <span className="text-accent">{e.company}</span>
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                    {e.start} — {e.end}
                    {e.current && <span className="ml-2 text-emerald-400">●</span>}
                  </span>
                </div>
                <p className="mt-3 max-w-2xl text-pretty text-ink-muted">{e.summary}</p>

                <ul className="mt-5 grid gap-2 md:grid-cols-2">
                  {e.highlights.map((h, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-ink-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span className="text-pretty">{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {e.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-16 grid gap-4 md:grid-cols-2">
        {EDUCATION.map((ed) => (
          <GlassCard key={ed.degree} className="p-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">Education</div>
            <h4 className="mt-2 font-display text-lg font-semibold text-ink">{ed.degree}</h4>
            <div className="mt-1 text-sm text-ink-muted">{ed.school}</div>
            <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">
              {ed.period}
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
