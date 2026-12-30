import { motion } from 'framer-motion';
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
import { Container } from '@/components/layout/Container';
import { MOTION_EASE } from '@/components/motion/Reveal';
import { Badge } from '@/components/ui';
import { SITE_CONFIG } from '@/config/site';

const IDENTITY_ITEMS = [
  { label: 'Software Development', icon: Terminal },
  { label: 'Full-Stack Engineering', icon: Layers3 },
  { label: 'Data Structures & Algorithms', icon: Code2 },
  { label: 'Artificial Intelligence & Machine Learning', icon: BrainCircuit },
] as const;

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh scroll-mt-20 flex-col justify-center overflow-hidden pt-20 pb-10 sm:pt-24 sm:pb-12"
    >
      {/* Restrained cinematic emerald aurora & architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[760px] aurora-hero"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[680px] grid-backdrop opacity-70"
      />
      {/* Subtle diagonal soft emerald light arc inspired by reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-120px] h-[520px] w-[1080px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.24) 0%, rgba(6, 78, 59, 0.12) 45%, transparent 72%)',
        }}
      />

      <Container size="wide" className="relative z-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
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
            className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-7 sm:flex-row sm:gap-3.5"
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
        </div>

        {/* Framed Editorial Profile Console (signature dark hero anchor) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: MOTION_EASE }}
          className="relative mx-auto mt-9 max-w-5xl sm:mt-10"
        >
          {/* Subtle top edge emerald shimmer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-px left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent-400/50 to-transparent"
          />

          <div className="overflow-hidden rounded-[var(--radius-card)] border border-border-default bg-gradient-to-b from-bg-elevated/75 via-bg-surface/85 to-bg-canvas/95 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.85)] backdrop-blur-xl">
            {/* Minimal top window bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle px-5 py-3 sm:px-7">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent-400/50" />
                <span className="ml-2 font-mono text-[11px] text-text-tertiary">
                  prince-kumar / profile
                </span>
              </div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-text-secondary">
                <GraduationCap className="h-3.5 w-3.5 text-accent-400" />
                <span>{SITE_CONFIG.university}</span>
              </div>
            </div>

            {/* Verified academic snapshot */}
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
                  <span className="font-display text-2xl font-semibold tracking-tight text-gradient-accent">
                    {SITE_CONFIG.cgpa}
                  </span>
                  <span className="font-mono text-xs text-text-tertiary">
                    / 10 CGPA
                  </span>
                </div>
              </div>
            </div>

            {/* Technical Identity Strip */}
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

        {/* Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-6 flex justify-center sm:mt-7"
        >
          <a
            href="#about"
            className="group inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-text-tertiary transition-colors hover:text-text-secondary focus-ring"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
