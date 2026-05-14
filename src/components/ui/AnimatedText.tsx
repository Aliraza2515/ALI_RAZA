'use client';

import { motion, type Variants } from 'framer-motion';
import { cn } from '@/lib/cn';

interface Props {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: keyof React.JSX.IntrinsicElements;
}

const container: Variants = {
  hidden: {},
  show: (stagger: number) => ({
    transition: { staggerChildren: stagger },
  }),
};

const word: Variants = {
  hidden: { y: '110%', opacity: 0 },
  show: { y: '0%', opacity: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export function AnimatedText({ text, className, delay = 0, stagger = 0.06, as: As = 'h2' }: Props) {
  const words = text.split(' ');
  const Tag = As as keyof React.JSX.IntrinsicElements;
  return (
    <Tag className={cn('inline-block', className)}>
      <motion.span
        className="inline-block"
        custom={stagger}
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ delayChildren: delay }}
      >
        {words.map((w, i) => (
          <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
            <motion.span className="inline-block" variants={word}>
              {w}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
