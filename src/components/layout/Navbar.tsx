'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { NAV_LINKS } from '@/lib/constants';
import { cn } from '@/lib/cn';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>('#hero');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive('#' + e.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed inset-x-0 top-0 z-[9000] mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 transition-all duration-500',
        scrolled && 'top-3',
      )}
    >
      <div
        className={cn(
          'flex w-full items-center justify-between rounded-full border border-white/[0.06] px-5 py-2 backdrop-blur-xl transition-all duration-500',
          scrolled ? 'bg-bg-elevated/70 shadow-glass' : 'bg-white/[0.02]',
        )}
      >
        <a href="#hero" className="group inline-flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-cyan font-display text-[13px] font-bold text-bg shadow-glow">
            A
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-ink md:inline">
            Ali Raza<span className="text-accent">.</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                className="group relative rounded-full px-3 py-1.5 text-[13px] font-medium text-ink-muted transition-colors hover:text-ink"
              >
                <span className="relative z-10">{l.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-0 rounded-full bg-white/[0.06]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <a
          href="#contact"
          className="hidden rounded-full bg-gradient-to-r from-accent to-accent-cyan px-4 py-1.5 text-[13px] font-semibold text-white shadow-glow transition-shadow hover:shadow-[0_0_40px_-8px_rgba(124,92,255,0.9)] md:inline-flex"
        >
          Let's talk
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((s) => !s)}
          className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.04] md:hidden"
        >
          <span className="flex flex-col gap-1">
            <span className={cn('h-px w-4 bg-ink transition-transform', open && 'translate-y-1 rotate-45')} />
            <span className={cn('h-px w-4 bg-ink transition-opacity', open && 'opacity-0')} />
            <span className={cn('h-px w-4 bg-ink transition-transform', open && '-translate-y-1 -rotate-45')} />
          </span>
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute left-4 right-4 top-[72px] flex flex-col rounded-2xl border border-white/[0.06] bg-bg-elevated/95 p-3 backdrop-blur-xl md:hidden"
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm text-ink-muted hover:bg-white/[0.04] hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </motion.nav>
      )}
    </motion.header>
  );
}
