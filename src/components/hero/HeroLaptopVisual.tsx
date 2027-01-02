import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Activity,
  CheckCircle2,
  ClipboardCheck,
  Database,
  Eye,
  Lock,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { MOTION_EASE } from '@/components/motion';
import { SITE_CONFIG } from '@/config/site';

const ANALYSIS_STEPS = [
  { label: 'MATLAB Quality Check', status: 'Demo OK' },
  { label: 'Async Inference Queue', status: 'Ready' },
  { label: 'Secure Image Serve', status: 'JWT · RBAC' },
] as const;

const KEY_ROWS = [
  Array.from({ length: 14 }),
  Array.from({ length: 13 }),
  Array.from({ length: 12 }),
  Array.from({ length: 10 }),
];

/**
 * Stylized vector retinal fundus illustration with an optional translucent
 * Grad-CAM attention heatmap overlay. Pure CSS/SVG, crisp at any resolution.
 */
function RetinalFundusPreview({ heatmap = false }: { heatmap?: boolean }) {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-white/10 bg-[#070a09]">
      <svg
        viewBox="0 0 120 120"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={heatmap ? 'fundus-bg-hm' : 'fundus-bg'} cx="48%" cy="50%" r="48%">
            <stop offset="0%" stopColor="#9c4228" />
            <stop offset="48%" stopColor="#692616" />
            <stop offset="84%" stopColor="#2e0f08" />
            <stop offset="100%" stopColor="#090707" />
          </radialGradient>
          <radialGradient id={heatmap ? 'optic-disc-hm' : 'optic-disc'} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fde68a" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="macula-spot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#260c07" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#260c07" stopOpacity="0" />
          </radialGradient>
          {heatmap && (
            <>
              <radialGradient id="cam-base" cx="50%" cy="50%" r="49%">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
                <stop offset="65%" stopColor="#0ea5e9" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.48" />
              </radialGradient>
              <radialGradient id="cam-hot-1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ef4444" stopOpacity="0.85" />
                <stop offset="35%" stopColor="#f59e0b" stopOpacity="0.65" />
                <stop offset="68%" stopColor="#34d399" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="cam-hot-2" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.72" />
                <stop offset="55%" stopColor="#10b981" stopOpacity="0.36" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
              </radialGradient>
            </>
          )}
        </defs>

        {/* Circular fundus aperture */}
        <circle cx="60" cy="60" r="52" fill={`url(#${heatmap ? 'fundus-bg-hm' : 'fundus-bg'})`} />

        {/* Subtle macula darkening */}
        <circle cx="66" cy="61" r="14" fill="url(#macula-spot)" />

        {/* Branching retinal vessels radiating from optic disc */}
        <g
          fill="none"
          stroke="#3b1109"
          strokeLinecap="round"
          strokeOpacity="0.78"
        >
          <path d="M 39 58 C 46 42, 62 28, 86 24" strokeWidth="1.9" />
          <path d="M 55 37 C 66 36, 74 39, 82 35" strokeWidth="1" />
          <path d="M 39 58 C 48 52, 62 46, 79 44" strokeWidth="1.15" />
          <path d="M 39 60 C 46 76, 62 90, 88 94" strokeWidth="1.9" />
          <path d="M 57 82 C 67 80, 76 76, 85 81" strokeWidth="1.05" />
          <path d="M 39 60 C 49 67, 63 72, 78 73" strokeWidth="1.1" />
          <path d="M 37 58 C 28 48, 22 36, 18 28" strokeWidth="1.35" />
          <path d="M 37 60 C 28 71, 21 82, 18 92" strokeWidth="1.35" />
          <path d="M 35 59 C 26 59, 19 57, 12 56" strokeWidth="1.05" />
        </g>

        {/* Fine highlights along major vessels */}
        <g
          fill="none"
          stroke="#c2410c"
          strokeLinecap="round"
          strokeOpacity="0.4"
        >
          <path d="M 41 56 C 48 43, 62 30, 82 26" strokeWidth="0.7" />
          <path d="M 41 62 C 48 75, 62 88, 83 92" strokeWidth="0.7" />
        </g>

        {/* Optic disc */}
        <circle cx="38" cy="59" r="11" fill={`url(#${heatmap ? 'optic-disc-hm' : 'optic-disc'})`} />

        {/* Grad-CAM attention heatmap overlay */}
        {heatmap && (
          <>
            <circle cx="60" cy="60" r="52" fill="url(#cam-base)" />
            <circle cx="67" cy="58" r="24" fill="url(#cam-hot-1)" />
            <circle cx="52" cy="41" r="17" fill="url(#cam-hot-2)" />
          </>
        )}

        {/* Outer circular lens mask */}
        <circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          stroke={heatmap ? 'rgba(52, 211, 153, 0.45)' : 'rgba(255, 255, 255, 0.16)'}
          strokeWidth="1"
        />
      </svg>

      {/* Subtle corner scan reticle */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1.5 top-1.5 h-2.5 w-2.5 border-l border-t border-accent-400/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 right-1.5 h-2.5 w-2.5 border-b border-r border-accent-400/55"
      />

      {/* Image Label Pill */}
      <span className="absolute bottom-1.5 left-1.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[7px] font-medium text-text-secondary backdrop-blur-sm sm:text-[7.5px]">
        {heatmap ? 'Grad-CAM' : 'Fundus'}
      </span>
    </div>
  );
}

/**
 * Monumental centered 3D laptop showcase inspired by the reference template:
 * giant emerald wordmark behind the lid, radial light atmosphere, scroll-linked
 * lid opening (starts closed at -78deg, opens gradually to 0deg), sculpted
 * perspective keyboard deck + trackpad, and a realistic RetinEx demo screening dashboard.
 */
export function HeroLaptopVisual() {
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 88%', 'center 38%'],
  });

  // Laptop lid starts closed (-78deg) and gradually hinges open to 0deg as the user scrolls
  const lidRotateX = useTransform(
    scrollYProgress,
    [0, 0.85],
    [shouldReduceMotion ? 0 : -78, 0]
  );
  // Screen wakes up and glows gradually as the lid opens
  const screenOpacity = useTransform(
    scrollYProgress,
    [0.08, 0.65],
    [shouldReduceMotion ? 1 : 0.14, 1]
  );
  const laptopScale = useTransform(
    scrollYProgress,
    [0, 0.85],
    [shouldReduceMotion ? 1 : 0.9, 1]
  );
  const wordmarkY = useTransform(
    scrollYProgress,
    [0, 1],
    [shouldReduceMotion ? 0 : 48, -10]
  );
  const wordmarkOpacity = useTransform(
    scrollYProgress,
    [0.12, 0.68, 1],
    [shouldReduceMotion ? 0.42 : 0.04, 0.52, 0.44]
  );

  return (
    <div
      ref={stageRef}
      className="relative mx-auto mt-10 w-full max-w-5xl select-none pt-10 sm:mt-12 sm:pt-16 lg:pt-20"
    >
      {/* Atmospheric emerald radial bloom & subtle speed-rays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[125%] -translate-x-1/2 opacity-65 blur-3xl sm:h-[540px]"
        style={{
          background:
            'radial-gradient(ellipse 58% 54% at 50% 42%, rgba(16, 185, 129, 0.34) 0%, rgba(6, 78, 59, 0.24) 45%, transparent 76%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-24px] h-[340px] w-full max-w-4xl -translate-x-1/2 opacity-35"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 85%, transparent 118deg, rgba(110, 231, 183, 0.16) 142deg, transparent 156deg, rgba(52, 211, 153, 0.2) 178deg, transparent 192deg, rgba(16, 185, 129, 0.18) 216deg, transparent 242deg)',
        }}
      />

      {/* Subtle ambient light flecks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-4 h-44 overflow-hidden opacity-55">
        <span className="absolute left-[14%] top-[24%] h-1 w-1 rounded-full bg-emerald-200/70 blur-[0.5px]" />
        <span className="absolute left-[26%] top-[62%] h-0.5 w-3 -rotate-45 rounded-full bg-emerald-300/60" />
        <span className="absolute right-[18%] top-[20%] h-0.5 w-3 rotate-45 rounded-full bg-emerald-200/65" />
        <span className="absolute right-[30%] top-[54%] h-1 w-1 rounded-full bg-emerald-300/60 blur-[0.5px]" />
      </div>

      {/* Giant Background Wordmark directly behind the open laptop lid */}
      <motion.span
        aria-hidden="true"
        style={{ y: wordmarkY, opacity: wordmarkOpacity }}
        className="pointer-events-none absolute left-1/2 top-[-6px] z-0 -translate-x-1/2 whitespace-nowrap font-display text-[clamp(4.4rem,13.5vw,11.5rem)] font-bold leading-none tracking-[-0.055em] text-[#34d399]/75 sm:top-[-12px]"
      >
        {SITE_CONFIG.wordmark}
      </motion.span>

      {/* 3D Perspective Laptop Stage */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.28, ease: MOTION_EASE }}
        style={{
          scale: laptopScale,
          perspective: 1600,
        }}
        className="relative z-10 mx-auto w-full max-w-[820px]"
      >
        {/* Screen Lid (starts closed at -78deg, hinges open smoothly on scroll) */}
        <motion.div
          style={{
            rotateX: lidRotateX,
            transformOrigin: 'bottom center',
            transformStyle: 'preserve-3d',
          }}
          className="relative rounded-t-[1.2rem] border border-white/15 bg-gradient-to-b from-[#17211d] via-[#0a0f0d] to-[#050807] p-[7px] shadow-[0_-8px_60px_-20px_rgba(16,185,129,0.28),0_26px_70px_-20px_rgba(0,0,0,0.95)] sm:rounded-t-[1.6rem] sm:p-[11px]"
        >
          {/* Crisp top edge specular highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />

          {/* Camera Notch */}
          <div
            aria-hidden="true"
            className="mx-auto mb-1.5 flex h-1.5 w-16 items-center justify-center rounded-full bg-black/90 sm:mb-2 sm:w-20"
          >
            <span className="h-1 w-1 rounded-full bg-emerald-400/45" />
          </div>

          {/* Display Viewport (illuminates gradually as the lid opens) */}
          <motion.div
            style={{ opacity: screenOpacity }}
            className="relative aspect-[16/9.6] w-full overflow-hidden rounded-[0.75rem] border border-white/10 bg-[#050c09] shadow-[inset_0_0_70px_rgba(16,185,129,0.16)] sm:rounded-[0.95rem]"
          >
            {/* Dark medical emerald aurora wallpaper inside screen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(85% 65% at 50% 8%, rgba(16, 185, 129, 0.28) 0%, rgba(10, 38, 34, 0.56) 46%, #050a09 92%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-12 h-36 w-[58%] rounded-[100%] bg-teal-900/30 blur-xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-10 h-36 w-[54%] rounded-[100%] bg-emerald-900/30 blur-xl"
            />

            {/* Floating RetinEx Medical Dashboard Window */}
            <div className="relative flex h-full flex-col justify-between p-2.5 sm:p-5">
              <div className="mx-auto flex w-full max-w-[95%] flex-1 overflow-hidden rounded-xl border border-teal-300/15 bg-[#08100f]/92 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.88)] backdrop-blur-md sm:rounded-2xl">
                {/* Tiny Medical Sidebar Rail */}
                <div className="hidden w-10 flex-col items-center justify-between border-r border-white/[0.07] bg-black/30 py-3 sm:flex">
                  <div className="flex flex-col items-center gap-3">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg border border-accent-400/35 bg-accent-500/15 text-accent-300">
                      <Eye className="h-3.5 w-3.5" />
                    </span>
                    <Activity className="h-3.5 w-3.5 text-text-tertiary" />
                    <ClipboardCheck className="h-3.5 w-3.5 text-text-tertiary" />
                    <Database className="h-3.5 w-3.5 text-text-tertiary" />
                    <Lock className="h-3.5 w-3.5 text-text-tertiary" />
                  </div>
                  <span className="h-4.5 w-4.5 rounded-full border border-teal-400/30 bg-teal-500/20" />
                </div>

                {/* Main RetinEx Screening Workspace */}
                <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3.5">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-1.5 sm:pb-2">
                    <div className="min-w-0">
                      <p className="truncate font-display text-[11px] font-semibold tracking-tight text-text-primary sm:text-sm">
                        Retin<span className="text-accent-300">Ex</span>{' '}
                        <span className="font-normal text-text-secondary">
                          Screening Interface
                        </span>
                      </p>
                      <p className="hidden truncate text-[8.5px] text-text-tertiary sm:block">
                        AI-assisted diabetic retinopathy workflow · Prototype view
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-accent-400/30 bg-accent-500/10 px-2 py-0.5 font-mono text-[7.5px] text-accent-200 sm:text-[8.5px]">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent-400" />
                      Demo Data
                    </span>
                  </div>

                  {/* Main Body Grid */}
                  <div className="mt-2 grid flex-1 grid-cols-1 gap-2 sm:mt-2.5 sm:grid-cols-[1.38fr_1fr] sm:gap-2.5">
                    {/* Left: Dual Retinal Previews + Demo Patient Info */}
                    <div className="flex flex-col justify-between gap-2">
                      <div className="grid grid-cols-2 gap-2">
                        <RetinalFundusPreview />
                        <RetinalFundusPreview heatmap />
                      </div>

                      {/* Fictional Demo Patient Metadata Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5">
                        <div className="flex items-center gap-1.5 text-[8px] text-text-primary sm:text-[9px]">
                          <UserRound className="h-3 w-3 shrink-0 text-accent-400" />
                          <span className="font-medium">Demo Patient</span>
                          <span className="font-mono text-text-tertiary">
                            RX-DEMO-014
                          </span>
                        </div>
                        <span className="font-mono text-[7.5px] text-text-tertiary sm:text-[8px]">
                          OS (Left) · Fictional
                        </span>
                      </div>
                    </div>

                    {/* Right: Image Analysis Panel + Screening Result Panel */}
                    <div className="hidden flex-col justify-between gap-2 sm:flex">
                      {/* Image Analysis Panel */}
                      <div className="rounded-lg border border-white/[0.08] bg-white/[0.025] p-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-text-tertiary">
                            Image Analysis
                          </span>
                          <Activity className="h-3 w-3 text-accent-300" />
                        </div>
                        <ul className="mt-2 space-y-1.5">
                          {ANALYSIS_STEPS.map((step) => (
                            <li
                              key={step.label}
                              className="flex items-center justify-between gap-2 text-[8.5px]"
                            >
                              <span className="inline-flex items-center gap-1.5 truncate text-text-secondary">
                                <CheckCircle2 className="h-2.5 w-2.5 shrink-0 text-accent-400" />
                                <span className="truncate">{step.label}</span>
                              </span>
                              <span className="shrink-0 font-mono text-[8px] text-accent-300">
                                {step.status}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Screening Result Panel (Non-diagnostic prototype wording) */}
                      <div className="rounded-lg border border-teal-400/25 bg-gradient-to-b from-accent-500/[0.08] to-black/40 p-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-teal-200/90">
                            Screening Result
                          </span>
                          <ShieldCheck className="h-3 w-3 text-accent-300" />
                        </div>
                        <p className="mt-1.5 font-display text-[11px] font-semibold text-text-primary">
                          Pending Doctor Review
                        </p>
                        <p className="mt-0.5 text-[8px] leading-snug text-text-tertiary">
                          AI-assisted prototype output only · Not a clinically
                          validated diagnosis.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tiny Medical/Backend Dock (desktop/tablet only to keep mobile screen crisp) */}
              <div className="mt-2 hidden justify-center sm:mt-2.5 sm:flex">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/55 px-3.5 py-1 backdrop-blur-md">
                  <Activity className="h-3 w-3 text-text-tertiary" />
                  <Database className="h-3 w-3 text-text-secondary" />
                  <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-md bg-accent-500/30 text-accent-200">
                    <Eye className="h-2.5 w-2.5" />
                  </span>
                  <ShieldCheck className="h-3 w-3 text-text-secondary" />
                </div>
              </div>
            </div>

            {/* Subtle glass sheen across display */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.06]"
            />
          </motion.div>
        </motion.div>

        {/* Sculpted Perspective Keyboard Deck & Wide Trackpad */}
        <div
          aria-hidden="true"
          className="relative mx-[-5.5%] overflow-hidden rounded-b-[1.4rem] rounded-t-[3px] border border-white/12 bg-gradient-to-b from-[#16231e] via-[#0c1310] to-[#060908] px-[9%] pb-3 pt-2.5 shadow-[0_34px_70px_-16px_rgba(0,0,0,0.98)] sm:mx-[-7.5%] sm:px-[10%] sm:pb-4 sm:pt-3.5"
          style={{
            transform: 'perspective(900px) rotateX(58deg)',
            transformOrigin: 'top center',
          }}
        >
          {/* Screen bounce glow along hinge edge */}
          <div className="pointer-events-none absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-300/45 to-transparent" />

          {/* Recessed Keyboard Well */}
          <div className="flex flex-col gap-1 rounded-lg border border-white/[0.06] bg-black/55 p-1.5 sm:gap-1.5 sm:p-2">
            {KEY_ROWS.map((keys, rowIdx) => (
              <div key={rowIdx} className="flex gap-1 sm:gap-1.5">
                {keys.map((_, keyIdx) => (
                  <span
                    key={keyIdx}
                    className="h-2.5 flex-1 rounded-[2px] border border-white/[0.07] bg-gradient-to-b from-[#18211d] to-[#0b100e] sm:h-3.5"
                  />
                ))}
              </div>
            ))}
          </div>

          {/* Wide Centered Trackpad */}
          <div className="mx-auto mt-2.5 h-8 w-[34%] rounded-md border border-white/[0.09] bg-gradient-to-b from-[#131b18] to-[#0a0f0d] sm:mt-3 sm:h-12" />
        </div>
      </motion.div>
    </div>
  );
}
