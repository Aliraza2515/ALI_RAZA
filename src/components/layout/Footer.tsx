'use client';

import { SITE } from '@/lib/constants';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/[0.06] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-cyan font-display font-bold text-bg shadow-glow">
            A
          </span>
          <div className="font-display text-sm text-ink">
            <span className="text-ink-muted">Crafted by</span> Ali Raza
          </div>
        </div>
        <div className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint">
          © {year} · All systems nominal
        </div>
        <div className="flex items-center gap-4 text-sm">
          <a className="text-ink-muted hover:text-ink" href={SITE.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="text-ink-muted hover:text-ink" href={`mailto:${SITE.email}`}>
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
