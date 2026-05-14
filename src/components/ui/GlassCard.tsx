'use client';

import { forwardRef } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/cn';

type Props = HTMLMotionProps<'div'> & {
  glow?: boolean;
};

export const GlassCard = forwardRef<HTMLDivElement, Props>(function GlassCard(
  { className, glow, children, ...rest },
  ref,
) {
  return (
    <motion.div
      ref={ref}
      {...rest}
      className={cn(
        'relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] backdrop-blur-xl',
        'shadow-glass before:absolute before:inset-0 before:rounded-2xl before:bg-gradient-to-br before:from-white/[0.06] before:to-transparent before:pointer-events-none',
        glow && 'after:absolute after:-inset-px after:rounded-2xl after:bg-gradient-to-r after:from-accent/40 after:via-accent-cyan/30 after:to-accent-pink/40 after:opacity-0 hover:after:opacity-100 after:transition-opacity after:duration-500 after:-z-10 after:blur-xl',
        className,
      )}
    >
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
});

