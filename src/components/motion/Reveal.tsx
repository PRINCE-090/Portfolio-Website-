import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

/** Smooth cinematic ease-out inspired by the reference template. */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  scale?: number;
  duration?: number;
  once?: boolean;
}

/**
 * Lightweight, GPU-composited entrance reveal respecting MotionConfig reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  y = 20,
  scale = 1,
  duration = 0.68,
  once = true,
  className,
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, amount: 'some' }}
      transition={{ duration, delay, ease: MOTION_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
