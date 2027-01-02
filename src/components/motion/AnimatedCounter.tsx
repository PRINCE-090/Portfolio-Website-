import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from './Reveal';

export interface AnimatedCounterProps {
  /** Target numeric value to count up to. */
  value: number;
  /** Number of decimal places to format (e.g., 1 for 8.2, 2 for 95.31). */
  decimals?: number;
  /** Optional suffix appended after the formatted number (e.g., '%', ' ms'). */
  suffix?: string;
  /** Optional prefix prepended before the formatted number. */
  prefix?: string;
  /** Duration of the count-up animation in seconds. */
  duration?: number;
  className?: string;
}

/**
 * Counts smoothly from 0 to `value` once scrolled into view.
 * Automatically renders the final value immediately when reduced motion is preferred.
 */
export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  duration = 1.1,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const shouldReduceMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(
    shouldReduceMotion ? value.toFixed(decimals) : (0).toFixed(decimals)
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(value.toFixed(decimals));
      return;
    }

    if (!isInView) return;

    const controls = animate(0, value, {
      duration,
      ease: MOTION_EASE,
      onUpdate: (latest) => {
        setDisplayValue(latest.toFixed(decimals));
      },
      onComplete: () => {
        setDisplayValue(value.toFixed(decimals));
      },
    });

    return () => controls.stop();
  }, [decimals, duration, isInView, shouldReduceMotion, value]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
