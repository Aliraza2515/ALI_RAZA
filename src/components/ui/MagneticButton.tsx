'use client';

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { useMagnetic } from '@/hooks/useMagnetic';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'ghost' | 'outline';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  icon?: ReactNode;
  as?: 'button' | 'a';
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
}

const styles: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-accent to-accent-cyan text-white shadow-glow hover:shadow-[0_0_50px_-8px_rgba(124,92,255,0.85)]',
  ghost:
    'bg-white/[0.04] text-ink border border-white/10 backdrop-blur hover:bg-white/[0.07]',
  outline:
    'border border-accent/60 text-ink hover:bg-accent/10',
};

export const MagneticButton = forwardRef<HTMLButtonElement, Props>(function MagneticButton(
  { children, variant = 'primary', icon, className, as = 'button', href, download, target, rel, ...rest },
  _ref,
) {
  const wrapRef = useMagnetic<HTMLDivElement>({ strength: 0.3 });

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && <span className="transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
      </span>
      <span className="pointer-events-none absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-accent-pink via-accent to-accent-cyan opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-70" />
    </>
  );

  const cls = cn(
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3 text-sm font-semibold tracking-wide transition-shadow duration-500',
    styles[variant],
    className,
  );

  return (
    <div ref={wrapRef} className="inline-block will-change-transform">
      {as === 'a' ? (
        <a href={href} download={download} target={target} rel={rel} className={cls}>
          {content}
        </a>
      ) : (
        <button {...rest} className={cls}>
          {content}
        </button>
      )}
    </div>
  );
});
