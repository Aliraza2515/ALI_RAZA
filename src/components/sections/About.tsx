'use client';

import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { AnimatedCounter } from '@/components/ui/Counter';
import { COUNTERS, SKILLS } from '@/data/skills';
import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="relative mx-auto w-full max-w-6xl px-6 py-32 md:py-40">
      <SectionHeading
        eyebrow="About"
        title="Backend instincts. Frontend taste. Full-stack outcomes."
        subtitle="I design and ship production systems end-to-end — clean architecture on the server, performance-tuned interfaces on the client, and AI-assisted workflows that compound velocity."
      />

      <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
        {COUNTERS.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
          >
            <GlassCard glow className="p-6">
              <div className="font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
                <AnimatedCounter value={c.value} suffix={c.suffix} />
              </div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                {c.label}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(SKILLS).map(([cat, items], i) => (
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.6, delay: i * 0.06 }}
          >
            <GlassCard glow className="h-full p-6">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(124,92,255,0.8)]" />
                <h3 className="font-display text-sm uppercase tracking-[0.18em] text-ink-muted">{cat}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[12px] text-ink transition-colors hover:border-accent/40 hover:bg-accent/10"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
