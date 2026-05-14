'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function Preloader() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let mounted = true;
    let p = 0;
    const tick = () => {
      if (!mounted) return;
      p += Math.random() * 14 + 4;
      const next = Math.min(100, p);
      setProgress(next);
      if (next < 100) {
        setTimeout(tick, 110);
      } else {
        setTimeout(() => mounted && setDone(true), 350);
      }
    };
    tick();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#06070b]"
        >
          <motion.div
            initial={{ scaleY: 1 }}
            exit={{ scaleY: 0, transformOrigin: 'top' }}
            transition={{ duration: 0.9, ease: [0.85, 0, 0.15, 1] }}
            className="absolute inset-0 bg-[#06070b]"
          />
          <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="font-display text-5xl tracking-tight text-ink">
              <span className="text-accent">A</span>R
            </div>
            <div className="h-px w-56 overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-accent via-accent-cyan to-accent-pink"
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.2 }}
              />
            </div>
            <div className="font-mono text-xs text-ink-muted tabular-nums">
              {Math.floor(progress).toString().padStart(3, '0')}%
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
