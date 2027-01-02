import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { MOTION_EASE } from '@/components/motion';
import { cn } from '@/lib/cn';

interface WorkflowLayer {
  id: string;
  layerLabel: string;
  title: string;
  details: string[];
}

const LAYERS: WorkflowLayer[] = [
  {
    id: 'pattern-classification',
    layerLabel: 'Layer 3',
    title: 'Pattern Classification',
    details: [
      'Identification of 8 DSA patterns',
      'Predicted pattern',
      'Classification result',
    ],
  },
  {
    id: 'feature-extraction',
    layerLabel: 'Layer 2',
    title: 'Feature Extraction',
    details: [
      'Text preprocessing',
      'TF-IDF features',
      'Weighted heuristic analysis',
    ],
  },
  {
    id: 'problem-input',
    layerLabel: 'Layer 1',
    title: 'Problem Input',
    details: [
      'Coding problem text',
      'LeetCode problem URL',
      'Input analysis',
    ],
  },
];

/**
 * Airy, wide 3-layer isometric glass slab stack matching the reference image:
 * all three slabs start tightly nested inside each other, and as the user scrolls
 * the top slab rises up while the bottom slab glides down to reveal every layer.
 */
export function AlgoSenseLayeredWorkflow() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 90%', 'center 42%'],
  });

  // Scroll-linked separation: start tightly stacked inside, then smoothly fan apart
  const topLayerZ = useTransform(
    scrollYProgress,
    [0, 1],
    [shouldReduceMotion ? 116 : 14, 116]
  );
  const middleLayerZ = useTransform(scrollYProgress, [0, 1], [0, 0]);
  const bottomLayerZ = useTransform(
    scrollYProgress,
    [0, 1],
    [shouldReduceMotion ? -116 : -14, -116]
  );
  const layerZValues = [topLayerZ, middleLayerZ, bottomLayerZ];

  return (
    <div ref={stageRef} className="relative flex flex-col items-center">
      {/* Spacious pure-obsidian isometric stage */}
      <div
        className="relative flex h-[340px] w-full max-w-[460px] items-center justify-center sm:h-[390px]"
        style={{ perspective: 1200 }}
      >
        {/* Soft emerald under-glow beneath the bottom slab */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-1/2 h-32 w-[82%] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(52, 211, 153, 0.42) 0%, rgba(16, 185, 129, 0.16) 52%, transparent 78%)',
          }}
        />

        {/* Stack container angled identically to reference Image 2 */}
        <div
          className="relative h-[220px] w-[300px] sm:h-[250px] sm:w-[360px]"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'rotateX(56deg) rotateZ(-30deg)',
          }}
        >
          {LAYERS.map((layer, index) => {
            const isHovered = hoveredId === layer.id;
            const hoveredIndex = LAYERS.findIndex((l) => l.id === hoveredId);
            const hoverOffsetY =
              hoveredIndex === -1
                ? 0
                : index < hoveredIndex
                  ? -12
                  : index > hoveredIndex
                    ? 12
                    : -4;

            return (
              <motion.div
                key={layer.id}
                style={{
                  z: layerZValues[index],
                  transformStyle: 'preserve-3d',
                  zIndex: 30 - index,
                }}
                className="absolute inset-0"
              >
                <motion.button
                  type="button"
                  onMouseEnter={() => setHoveredId(layer.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(layer.id)}
                  onBlur={() => setHoveredId(null)}
                  aria-label={`${layer.layerLabel}: ${layer.title}`}
                  animate={{ y: shouldReduceMotion ? 0 : hoverOffsetY }}
                  transition={{ duration: 0.28, ease: MOTION_EASE }}
                  className={cn(
                    'h-full w-full cursor-pointer rounded-[26px] border p-6 text-left backdrop-blur-md transition-colors duration-300 focus-ring sm:rounded-[30px] sm:p-7',
                    // Bottom Layer (Problem Input) — signature crisp emerald rim + glow
                    index === 2 &&
                      'border-emerald-400/55 bg-[#09120f]/92 shadow-[0_0_46px_-8px_rgba(52,211,153,0.48),inset_0_0_30px_rgba(16,185,129,0.08)]',
                    // Middle Layer (Feature Extraction) — translucent frosted glass
                    index === 1 &&
                      'border-white/14 bg-[#0d1210]/76 shadow-[0_24px_50px_-20px_rgba(0,0,0,0.85)]',
                    // Top Layer (Pattern Classification) — crisp dark translucent glass
                    index === 0 &&
                      'border-white/16 bg-[#111715]/82 shadow-[0_28px_60px_-22px_rgba(0,0,0,0.92)]',
                    isHovered && 'border-emerald-300/80'
                  )}
                >
                  {/* Layer 3 Visual: Bold emerald bar + sleek classification result lines */}
                  {index === 0 && (
                    <div className="flex flex-col gap-3">
                      <div className="h-2.5 w-[38%] rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.75)]" />
                      <div className="h-2 w-[82%] rounded-full bg-white/[0.11]" />
                      <div className="h-2 w-[74%] rounded-full bg-white/[0.08]" />
                      <div className="h-2 w-[66%] rounded-full bg-white/[0.08]" />
                      <div className="h-2 w-[54%] rounded-full bg-white/[0.06]" />
                    </div>
                  )}

                  {/* Layer 2 Visual: Minimalist dot-matrix grid with glowing emerald feature nodes */}
                  {index === 1 && (
                    <div
                      aria-hidden="true"
                      className="grid grid-cols-10 gap-2.5 pt-1 opacity-80"
                    >
                      {Array.from({ length: 40 }).map((_, dotIdx) => {
                        const isHot =
                          dotIdx === 7 ||
                          dotIdx === 14 ||
                          dotIdx === 26 ||
                          dotIdx === 33;
                        return (
                          <span
                            key={dotIdx}
                            className={cn(
                              'rounded-full',
                              isHot
                                ? 'h-2 w-2 bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.95)]'
                                : 'h-1 w-1 bg-white/25'
                            )}
                          />
                        );
                      })}
                    </div>
                  )}

                  {/* Layer 1 Visual: Clean grid of rounded dark input source tiles */}
                  {index === 2 && (
                    <div
                      aria-hidden="true"
                      className="grid grid-cols-4 gap-2.5 pt-1"
                    >
                      {Array.from({ length: 8 }).map((_, tileIdx) => (
                        <span
                          key={tileIdx}
                          className="h-10 rounded-xl border border-white/[0.06] bg-white/[0.04] sm:h-12"
                        />
                      ))}
                    </div>
                  )}

                  {/* Crisp White Edge Title matching reference Image 2 */}
                  <span className="absolute bottom-5 left-6 font-display text-[15px] font-semibold tracking-tight text-white sm:bottom-6 sm:left-7 sm:text-[17px]">
                    {layer.title}
                  </span>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Clean Minimal Legend Below (100% readable, zero overlap) */}
      <div className="mt-2 grid w-full grid-cols-1 gap-2 sm:grid-cols-3">
        {[...LAYERS].reverse().map((layer) => {
          const isActive = hoveredId === layer.id;
          return (
            <button
              key={layer.id}
              type="button"
              onMouseEnter={() => setHoveredId(layer.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() =>
                setHoveredId((prev) => (prev === layer.id ? null : layer.id))
              }
              className={cn(
                'cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-all duration-200 focus-ring',
                isActive
                  ? 'border-border-accent bg-accent-500/[0.08]'
                  : 'border-border-subtle bg-bg-void/60 hover:border-border-default'
              )}
            >
              <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-accent-300">
                {layer.layerLabel}
              </span>
              <p className="mt-0.5 text-xs font-semibold text-text-primary">
                {layer.title}
              </p>
              <p className="mt-1 text-[10.5px] leading-snug text-text-tertiary">
                {layer.details.join(' · ')}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
