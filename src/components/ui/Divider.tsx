import { cn } from '@/lib/cn';

export interface DividerProps {
  className?: string;
  glow?: boolean;
}

export function Divider({ className, glow = false }: DividerProps) {
  return (
    <div
      role="separator"
      className={cn(
        'h-px w-full',
        glow
          ? 'bg-gradient-to-r from-transparent via-accent-400/35 to-transparent'
          : 'bg-gradient-to-r from-transparent via-border-default to-transparent',
        className
      )}
    />
  );
}
