'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TECH_ORBIT } from '@/data/skills';

const TechSphere = dynamic(() => import('@/components/three/TechSphere').then((m) => m.TechSphere), {
  ssr: false,
});

export function TechStack() {
  return (
    <section id="stack" className="relative mx-auto w-full max-w-6xl px-6 py-32 md:py-40">
      <SectionHeading
        eyebrow="Stack"
        title="The orbit of tools I ship with."
        subtitle="From server-side architecture to high-FPS interfaces — a curated stack tuned for velocity and reliability."
        align="center"
        className="mx-auto"
      />

      <div className="mt-16 grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-square w-full max-w-[520px]">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,_rgba(124,92,255,0.18)_0%,_transparent_60%)]" />
          <TechSphere />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3"
        >
          {TECH_ORBIT.map((t, i) => (
            <motion.div
              key={t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] p-4 transition-colors hover:border-accent/40"
            >
              <span className="font-display text-sm font-semibold text-ink">{t}</span>
              <span className="pointer-events-none absolute inset-0 -translate-y-full bg-gradient-to-b from-accent/20 to-transparent transition-transform duration-500 group-hover:translate-y-0" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
