import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export type BadgeVariant = 'default' | 'accent' | 'outline' | 'mono';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-white/[0.05] text-text-secondary border-border-subtle',
  accent: 'bg-accent-500/10 text-accent-300 border-border-accent',
  outline: 'bg-transparent text-text-secondary border-border-default',
  mono: 'bg-bg-surface text-text-tertiary border-border-subtle font-mono text-[11px] uppercase tracking-[0.12em]',
};

export function Badge({
  variant = 'default',
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-[-0.005em] whitespace-nowrap',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-accent-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
        />
      )}
      {children}
    </span>
  );
}
