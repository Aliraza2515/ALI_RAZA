'use client';

import { motion } from 'framer-motion';
import { TESTIMONIALS } from '@/data/testimonials';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';

export function Testimonials() {
  const loop = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="relative w-full overflow-hidden py-32 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Voices"
          title="What collaborators say."
          subtitle="Selected reflections from teammates, clients, and product partners."
        />
      </div>

      <div className="relative mt-16">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-bg to-transparent" />

        <motion.div
          className="flex w-max gap-6 px-6"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
        >
          {loop.map((t, i) => (
            <GlassCard key={`${t.id}-${i}`} glow className="w-[360px] shrink-0 p-6 md:w-[420px] md:p-8">
              <div className="font-display text-3xl leading-none text-accent">"</div>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-ink">{t.quote}</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-cyan font-display text-xs font-bold text-bg">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .slice(0, 2)}
                </span>
                <div>
                  <div className="text-sm font-semibold text-ink">{t.name}</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
