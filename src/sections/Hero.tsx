import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Code2,
  Download,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import { HeroLaptopVisual } from '@/components/hero/HeroLaptopVisual';
import { Container } from '@/components/layout/Container';
import { AnimatedCounter, MOTION_EASE } from '@/components/motion';
import { Badge } from '@/components/ui';
import { SITE_CONFIG } from '@/config/site';

const IDENTITY_ITEMS = [
  { label: 'Software Development', icon: Terminal },
  { label: 'Full-Stack Engineering', icon: Layers3 },
  { label: 'Data Structures & Algorithms', icon: Code2 },
  { label: 'Artificial Intelligence & Machine Learning', icon: BrainCircuit },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked parallax echoing the reference hero stage
  const copyY = useTransform(scrollYProgress, [0, 0.55], [0, shouldReduceMotion ? 0 : -32]);
  const copyOpacity = useTransform(
    scrollYProgress,
    [0, 0.45],
    [1, shouldReduceMotion ? 1 : 0.35]
  );
  const hintOpacity = useTransform(
    scrollYProgress,
    [0, 0.14],
    [1, shouldReduceMotion ? 1 : 0]
  );
  const hintY = useTransform(scrollYProgress, [0, 0.14], [0, shouldReduceMotion ? 0 : 10]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex flex-col justify-center overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-16"
    >
      {/* Restrained cinematic emerald aurora & architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[820px] aurora-hero"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[680px] grid-backdrop opacity-65"
      />
      <div
        aria-hidden="true"
        className="animate-aurora-drift pointer-events-none absolute left-1/2 top-[-120px] h-[520px] w-[1080px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.26) 0%, rgba(6, 78, 59, 0.14) 45%, transparent 72%)',
        }}
      />

      <Container size="wide" className="relative z-10">
        {/* Centered Editorial Hero Copy (mirrors reference composition) */}
        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="mx-auto flex max-w-4xl flex-col items-center text-center will-change-transform"
        >
          {/* Availability Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: MOTION_EASE }}
          >
            <Badge variant="accent" dot className="px-3.5 py-1.5 text-[0.76rem]">
              {SITE_CONFIG.availability}
            </Badge>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: MOTION_EASE }}
            className="mt-5 text-[length:var(--text-hero)] font-semibold leading-[1.03] tracking-[-0.042em] text-gradient-light sm:mt-6"
          >
            Engineering Ideas Into{' '}
            <span className="text-gradient-accent">
              <span className="whitespace-nowrap">Real-World</span> Software.
            </span>
          </motion.h1>

          {/* Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: MOTION_EASE }}
            className="mt-4 max-w-2xl text-[0.95rem] leading-[1.65] text-text-secondary sm:mt-5 sm:text-[1.05rem]"
          >
            {SITE_CONFIG.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: MOTION_EASE }}
            className="mt-6 flex w-full flex-col items-center justify-center gap-3 sm:mt-7 sm:w-auto sm:flex-row sm:gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/80 bg-text-primary px-7 text-[0.92rem] font-medium tracking-[-0.01em] text-text-inverse shadow-[var(--shadow-pill-light)] transition-all duration-200 hover:bg-white active:scale-[0.98] focus-ring sm:w-auto"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href="/resume/Prince_Kumar.pdf"
              download="Prince_Kumar.pdf"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border-default bg-bg-surface/75 px-7 text-[0.92rem] font-medium tracking-[-0.01em] text-text-primary backdrop-blur-md transition-all duration-200 hover:border-border-strong hover:bg-bg-elevated active:scale-[0.98] focus-ring sm:w-auto"
            >
              <Download className="h-4 w-4 text-accent-300" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social & Contact Links */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: MOTION_EASE }}
            className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Prince Kumar on GitHub"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-border-subtle bg-white/[0.03] px-3.5 text-xs font-medium text-text-secondary transition-all duration-200 hover:border-border-default hover:bg-white/[0.06] hover:text-text-primary focus-ring"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <span aria-hidden="true" className="hidden h-3.5 w-px bg-border-default sm:block" />

            <a
              href={SITE_CONFIG.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Prince Kumar on LinkedIn"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-border-subtle bg-white/[0.03] px-3.5 text-xs font-medium text-text-secondary transition-all duration-200 hover:border-border-default hover:bg-white/[0.06] hover:text-text-primary focus-ring"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>

            <span aria-hidden="true" className="hidden h-3.5 w-px bg-border-default sm:block" />

            <a
              href={SITE_CONFIG.links.email}
              aria-label={`Email Prince Kumar at ${SITE_CONFIG.links.emailAddress}`}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-border-subtle bg-white/[0.03] px-3.5 text-xs font-medium text-text-secondary transition-all duration-200 hover:border-border-accent/60 hover:bg-white/[0.06] hover:text-text-primary focus-ring"
            >
              <Mail className="h-3.5 w-3.5 text-accent-300" />
              <span>{SITE_CONFIG.links.emailAddress}</span>
            </a>
          </motion.div>

          {/* Scroll Cue (fades out immediately on scroll like reference) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            style={{ opacity: hintOpacity, y: hintY }}
            className="mt-6 flex justify-center"
          >
            <a
              href="#about"
              className="group inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-text-tertiary transition-colors hover:text-text-secondary focus-ring"
            >
              <span>Scroll to open</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Monumental Centered 3D Laptop Showcase (exact reference style) */}
        <HeroLaptopVisual />

        {/* Verified Academic Snapshot Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: MOTION_EASE }}
          className="relative mx-auto mt-12 max-w-5xl sm:mt-16"
        >
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-border-default bg-gradient-to-b from-bg-elevated/70 via-bg-surface/85 to-bg-canvas/95 backdrop-blur-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle px-5 py-3 sm:px-6">
              <span className="font-mono text-[11px] text-text-tertiary">
                prince-kumar / profile
              </span>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-secondary">
                <GraduationCap className="h-3.5 w-3.5 text-accent-400" />
                <span>{SITE_CONFIG.university}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-border-subtle sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="px-5 py-4 sm:px-6 sm:py-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-tertiary">
                  Program
                </p>
                <p className="mt-1.5 font-display text-base font-semibold tracking-tight text-text-primary lg:text-lg">
                  B.E. CSE (AI &amp; ML)
                </p>
                <p className="mt-0.5 text-xs text-text-secondary">
                  Third-year undergraduate
                </p>
              </div>

              <div className="px-5 py-4 sm:px-6 sm:py-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-tertiary">
                  University
                </p>
                <p className="mt-1.5 whitespace-nowrap font-display text-base font-semibold tracking-tight text-text-primary lg:text-lg">
                  {SITE_CONFIG.university}
                </p>
                <p className="mt-0.5 text-xs text-text-secondary">
                  Computer Science Engineering
                </p>
              </div>

              <div className="px-5 py-4 sm:px-6 sm:py-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-text-tertiary">
                  Academic Standing
                </p>
                <div className="mt-1.5 flex items-baseline gap-1.5">
                  <AnimatedCounter
                    value={Number(SITE_CONFIG.cgpa)}
                    decimals={1}
                    duration={0.95}
                    className="font-display text-2xl font-semibold tracking-tight text-gradient-accent"
                  />
                  <span className="font-mono text-xs text-text-tertiary">
                    / 10 CGPA
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-border-subtle bg-white/[0.015] px-5 py-3.5 sm:px-6">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:flex lg:flex-wrap lg:items-center lg:justify-between">
                {IDENTITY_ITEMS.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-surface/70 px-3.5 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-border-accent/60 hover:text-text-primary"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-accent-400" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
