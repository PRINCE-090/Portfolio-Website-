import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  once?: boolean;
}

/**
 * Lightweight, GPU-composited entrance reveal respecting MotionConfig reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  y = 18,
  once = true,
  className,
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: MOTION_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
