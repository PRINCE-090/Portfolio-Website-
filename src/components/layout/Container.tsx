import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'default' | 'narrow' | 'wide';
}

export function Container({
  size = 'default',
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-5 sm:px-8 lg:px-10',
        size === 'narrow' && 'max-w-4xl',
        size === 'default' && 'max-w-6xl',
        size === 'wide' && 'max-w-[78rem]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
