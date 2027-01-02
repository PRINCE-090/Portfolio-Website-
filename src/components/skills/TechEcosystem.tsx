import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Cpu,
  Database,
  GitBranch,
  Layers,
  LayoutTemplate,
  Server,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
import { MOTION_EASE, Reveal } from '@/components/motion';
import { cn } from '@/lib/cn';

interface EcosystemNode {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  technologies: string[];
  /** Desktop SVG viewBox (960 x 440) coordinates & bezier path to hub (480, 220). */
  desktopPos: { left: string; top: string };
  path: string;
  dotPos: { cx: number; cy: number };
}

const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    description:
      'Responsive interfaces built with component architecture and clean visual hierarchy.',
    icon: LayoutTemplate,
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    desktopPos: { left: '16%', top: '20%' },
    path: 'M 426 202 C 320 202, 260 88, 160 88',
    dotPos: { cx: 426, cy: 202 },
  },
  {
    id: 'backend',
    label: 'Backend',
    description:
      'RESTful services, authentication flows, and structured API architecture.',
    icon: Server,
    technologies: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication'],
    desktopPos: { left: '11%', top: '50%' },
    path: 'M 426 220 C 310 220, 220 220, 112 220',
    dotPos: { cx: 426, cy: 220 },
  },
  {
    id: 'programming',
    label: 'Programming',
    description:
      'Core languages for problem-solving, systems work, and application engineering.',
    icon: Terminal,
    technologies: ['C++', 'Python', 'JavaScript'],
    desktopPos: { left: '16%', top: '80%' },
    path: 'M 426 238 C 320 238, 260 352, 160 352',
    dotPos: { cx: 426, cy: 238 },
  },
  {
    id: 'databases',
    label: 'Databases',
    description:
      'Relational and document databases for reliable schema design and persistence.',
    icon: Database,
    technologies: ['PostgreSQL', 'MongoDB', 'MySQL'],
    desktopPos: { left: '84%', top: '20%' },
    path: 'M 534 202 C 640 202, 700 88, 800 88',
    dotPos: { cx: 534, cy: 202 },
  },
  {
    id: 'dev-tools',
    label: 'Development Tools',
    description:
      'Version control, CI automation, containerization, API debugging, and testing.',
    icon: GitBranch,
    technologies: [
      'Git',
      'GitHub',
      'GitHub Actions',
      'Docker',
      'Postman',
      'Vitest',
    ],
    desktopPos: { left: '89%', top: '50%' },
    path: 'M 534 220 C 650 220, 740 220, 848 220',
    dotPos: { cx: 534, cy: 220 },
  },
  {
    id: 'core-cs',
    label: 'Core CS',
    description:
      'Foundational computer science concepts that anchor engineering decisions.',
    icon: Cpu,
    technologies: [
      'DSA',
      'Object-Oriented Design',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
    desktopPos: { left: '84%', top: '80%' },
    path: 'M 534 238 C 640 238, 700 352, 800 352',
    dotPos: { cx: 534, cy: 238 },
  },
];

/**
 * Interactive hub-and-spoke technology ecosystem inspired by the reference diagram,
 * built strictly from Prince Kumar's verified tech stack.
 */
export function TechEcosystem() {
  const [selectedId, setSelectedId] = useState<string>('frontend');
  const shouldReduceMotion = useReducedMotion();

  const selectedNode =
    ECOSYSTEM_NODES.find((node) => node.id === selectedId) ??
    ECOSYSTEM_NODES[0];

  return (
    <Reveal delay={0.1} className="mt-14">
      <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-border-default bg-gradient-to-b from-bg-surface/90 via-bg-void to-bg-canvas p-6 sm:p-8 lg:p-10">
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent-300">
              Interactive Ecosystem
            </span>
            <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-gradient-light sm:text-2xl">
              Connected Engineering Stack
            </h3>
          </div>
          <p className="text-xs text-text-tertiary">
            Hover or select a node to inspect its technologies
          </p>
        </div>

        {/* Desktop Hub-and-Spoke Diagram */}
        <div className="relative mt-8 hidden h-[440px] w-full md:block">
          {/* Animated SVG Bezier Connections */}
          <svg
            viewBox="0 0 960 440"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {ECOSYSTEM_NODES.map((node, idx) => {
              const isSelected = node.id === selectedId;
              return (
                <g key={node.id}>
                  <motion.path
                    d={node.path}
                    fill="none"
                    stroke={
                      isSelected
                        ? 'rgba(52, 211, 153, 0.95)'
                        : 'rgba(110, 231, 183, 0.22)'
                    }
                    strokeWidth={isSelected ? 2.25 : 1.25}
                    strokeLinecap="round"
                    initial={
                      shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }
                    }
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.9,
                      delay: idx * 0.08,
                      ease: MOTION_EASE,
                    }}
                  />
                  <circle
                    cx={node.dotPos.cx}
                    cy={node.dotPos.cy}
                    r={isSelected ? 4.5 : 3}
                    fill={
                      isSelected
                        ? 'rgba(110, 231, 183, 1)'
                        : 'rgba(52, 211, 153, 0.5)'
                    }
                  />
                </g>
              );
            })}
          </svg>

          {/* Central Hub with Concentric Rings */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {/* Concentric rounded-square halo rings echoing reference image */}
            <div
              aria-hidden="true"
              className="absolute -inset-9 rounded-[2rem] border border-accent-400/10"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[1.7rem] border border-accent-400/18"
            />
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[1.4rem] border border-accent-400/28 bg-accent-500/[0.04]"
            />

            <div className="relative flex h-28 w-28 flex-col items-center justify-center gap-1.5 rounded-[1.25rem] border border-accent-400/45 bg-gradient-to-b from-[#0f231b] to-[#060c0a] px-2 text-center shadow-[0_0_50px_-10px_rgba(16,185,129,0.5)]">
              <Layers className="h-6 w-6 text-accent-300" />
              <span className="font-mono text-[9.5px] font-medium leading-tight tracking-[0.12em] text-text-primary">
                MY TECH
                <br />
                STACK
              </span>
            </div>
          </div>

          {/* Connected Technology Nodes */}
          {ECOSYSTEM_NODES.map((node, idx) => {
            const Icon = node.icon;
            const isSelected = node.id === selectedId;
            return (
              <motion.button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                onMouseEnter={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, scale: 0.88 }
                }
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.55,
                  delay: 0.15 + idx * 0.06,
                  ease: MOTION_EASE,
                }}
                style={{
                  left: node.desktopPos.left,
                  top: node.desktopPos.top,
                }}
                className={cn(
                  'group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer flex flex-col items-center gap-2 focus-ring rounded-2xl'
                )}
              >
                <span
                  className={cn(
                    'flex h-16 w-16 items-center justify-center rounded-2xl border transition-all duration-250',
                    isSelected
                      ? 'border-accent-400/80 bg-gradient-to-b from-[#132920] to-[#09120e] text-accent-200 shadow-[0_0_28px_-6px_rgba(52,211,153,0.65)] scale-105'
                      : 'border-border-default bg-bg-surface/95 text-text-secondary hover:border-border-accent/60 hover:text-text-primary'
                  )}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <span
                  className={cn(
                    'whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium transition-colors',
                    isSelected ? 'text-accent-200' : 'text-text-secondary'
                  )}
                >
                  {node.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile / Compact Hub & Grid Fallback */}
        <div className="mt-6 flex flex-col items-center gap-5 md:hidden">
          <div className="flex items-center gap-2.5 rounded-2xl border border-accent-400/45 bg-gradient-to-b from-[#0f231b] to-[#060c0a] px-5 py-3 shadow-[0_0_32px_-8px_rgba(16,185,129,0.45)]">
            <Layers className="h-4.5 w-4.5 text-accent-300" />
            <span className="font-mono text-xs font-medium tracking-[0.12em] text-text-primary">
              MY TECH STACK
            </span>
          </div>

          <div className="grid w-full grid-cols-2 gap-2.5">
            {ECOSYSTEM_NODES.map((node) => {
              const Icon = node.icon;
              const isSelected = node.id === selectedId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    'flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-3 text-left transition-all duration-200 focus-ring',
                    isSelected
                      ? 'border-accent-400/75 bg-accent-500/12 text-text-primary shadow-[0_0_20px_-8px_rgba(52,211,153,0.5)]'
                      : 'border-border-subtle bg-bg-surface/80 text-text-secondary hover:border-border-default'
                  )}
                >
                  <Icon
                    className={cn(
                      'h-4 w-4 shrink-0',
                      isSelected ? 'text-accent-300' : 'text-text-tertiary'
                    )}
                  />
                  <span className="text-[11px] font-medium leading-tight">
                    {node.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Node Details Bar */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: MOTION_EASE }}
            className="mt-6 rounded-2xl border border-border-accent/30 bg-bg-surface/85 p-5 sm:p-6"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-accent/50 bg-accent-500/12 text-accent-300">
                  <selectedNode.icon className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="font-display text-base font-semibold text-text-primary">
                    {selectedNode.label}
                  </h4>
                  <p className="mt-0.5 text-sm text-text-secondary">
                    {selectedNode.description}
                  </p>
                </div>
              </div>

              <ul className="flex flex-wrap gap-2 lg:justify-end">
                {selectedNode.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-border-accent/35 bg-accent-500/[0.08] px-3 py-1 font-mono text-[11px] font-medium text-accent-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Reveal>
  );
}
