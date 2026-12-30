import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export interface SectionShellProps extends HTMLAttributes<HTMLElement> {
  id?: string;
  spaced?: boolean;
}

export function SectionShell({
  id,
  spaced = true,
  className,
  children,
  ...props
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative overflow-x-clip',
        spaced && 'section-spacing',
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
