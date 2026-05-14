'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap, ScrollTrigger, registerGsap } from '@/lib/gsap';
import { PROJECTS } from '@/data/projects';
import type { Project } from '@/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';
import { FiArrowUpRight, FiGithub, FiX } from 'react-icons/fi';

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Project | null>(null);

  useEffect(() => {
    registerGsap();
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    if (window.matchMedia('(max-width: 900px)').matches) return;

    const ctx = gsap.context(() => {
      const total = track.scrollWidth - window.innerWidth + 96;
      gsap.to(track, {
        x: -total,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${total}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="relative w-full overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 pt-32 md:pt-40">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects that ship — and stay shipped."
          subtitle="A cross-section of fintech, identity, AI, HR, and workflow platforms I've designed, built, and operated."
        />
      </div>

      <div
        ref={trackRef}
        className="mt-16 flex w-max gap-6 px-6 md:gap-8 md:px-12"
        style={{ willChange: 'transform' }}
      >
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} onOpen={() => setOpen(p)} />
        ))}
        <div className="w-12 shrink-0" />
      </div>

      <AnimatePresence>
        {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.button
      onClick={onOpen}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: Math.min(index * 0.05, 0.3) }}
      className="group relative h-[70vh] w-[78vw] shrink-0 overflow-hidden rounded-3xl border border-white/[0.06] bg-bg-elevated text-left md:h-[75vh] md:w-[60vw] lg:w-[44vw]"
    >
      <div
        className="absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(120% 80% at 20% 0%, ${project.accent}40 0%, transparent 60%), radial-gradient(120% 80% at 100% 100%, ${project.accent}30 0%, transparent 55%)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />

      <div className="relative z-10 flex h-full flex-col justify-between p-8 md:p-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">
              {String(index + 1).padStart(2, '0')} · {project.role}
              {project.status === 'ongoing' && <span className="ml-2 text-accent-cyan">● Ongoing</span>}
            </div>
            <h3 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
              {project.title}
            </h3>
            <p className="mt-3 max-w-md text-pretty text-base text-ink-muted">{project.tagline}</p>
          </div>
          <span
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-ink transition-transform duration-300 group-hover:rotate-45 group-hover:bg-accent group-hover:text-white"
            aria-hidden
          >
            <FiArrowUpRight size={20} />
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tech.slice(0, 6).map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[9500] flex items-center justify-center px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div
        className="absolute inset-0 bg-bg/80 backdrop-blur-xl"
        onClick={onClose}
        aria-hidden
      />
      <motion.div
        initial={{ y: 40, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-h-[85vh] w-full max-w-3xl overflow-hidden overflow-y-auto rounded-3xl border border-white/10 bg-bg-elevated p-8 md:p-10"
        style={{
          backgroundImage: `radial-gradient(120% 80% at 0% 0%, ${project.accent}30 0%, transparent 55%)`,
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-ink hover:bg-white/10"
        >
          <FiX />
        </button>

        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-muted">{project.role}</div>
        <h3 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink md:text-5xl">
          {project.title}
        </h3>
        <p className="mt-4 max-w-2xl text-pretty text-ink-muted">{project.description}</p>

        <ul className="mt-6 space-y-3">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex gap-3 text-sm text-ink">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: project.accent, boxShadow: `0 0 10px ${project.accent}` }}
              />
              <span className="text-pretty text-ink-muted">{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent-cyan px-5 py-2.5 text-sm font-semibold text-white shadow-glow"
            >
              Live Demo <FiArrowUpRight />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-ink hover:bg-white/[0.08]"
            >
              <FiGithub /> Source
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
