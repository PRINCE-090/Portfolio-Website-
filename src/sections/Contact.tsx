import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { SectionShell } from '@/components/layout/SectionShell';
import { Reveal } from '@/components/motion/Reveal';
import { SectionHeading } from '@/components/ui';
import { SITE_CONFIG } from '@/config/site';

const CONTACT_CHANNELS = [
  {
    label: 'Email',
    value: SITE_CONFIG.links.emailAddress,
    href: SITE_CONFIG.links.email,
    icon: Mail,
    external: false,
    ariaLabel: `Email Prince Kumar at ${SITE_CONFIG.links.emailAddress}`,
  },
  {
    label: 'GitHub',
    value: 'github.com/PRINCE-090',
    href: SITE_CONFIG.links.github,
    icon: Github,
    external: true,
    ariaLabel: 'Prince Kumar on GitHub',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/--prince--kumar',
    href: SITE_CONFIG.links.linkedin,
    icon: Linkedin,
    external: true,
    ariaLabel: 'Prince Kumar on LinkedIn',
  },
] as const;

export function Contact() {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end end'],
  });
  const glowScale = useTransform(
    scrollYProgress,
    [0, 1],
    [shouldReduceMotion ? 1 : 0.9, 1.04]
  );
  const glowOpacity = useTransform(
    scrollYProgress,
    [0, 0.7, 1],
    [shouldReduceMotion ? 1 : 0.45, 0.95, 1]
  );

  return (
    <SectionShell
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 pb-16 sm:pb-24"
    >
      <Container size="wide" className="relative z-10">
        <Reveal scale={0.985}>
          <div
            ref={cardRef}
            className="relative overflow-hidden rounded-[2rem] border border-border-default bg-bg-surface/85 px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16"
          >
            {/* Signature cinematic emerald bottom glow with scroll bloom */}
            <motion.div
              aria-hidden="true"
              style={{ scale: glowScale, opacity: glowOpacity }}
              className="pointer-events-none absolute inset-0 aurora-cta will-change-transform"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-px left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent-400/55 to-transparent"
            />

            <div className="relative z-10 flex flex-col items-center text-center">
              <SectionHeading
                id="contact-heading"
                eyebrow="CONTACT"
                title="Let's Build Something Meaningful."
                description="I'm interested in software development opportunities, challenging engineering problems, and connecting with people who build impactful products."
                align="center"
              />

              {/* Primary Closing CTAs */}
              <div className="mt-9 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-4">
                <a
                  href={SITE_CONFIG.links.email}
                  aria-label={`Email Prince Kumar at ${SITE_CONFIG.links.emailAddress}`}
                  className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/80 bg-text-primary px-7 text-[0.92rem] font-medium tracking-[-0.01em] text-text-inverse shadow-[var(--shadow-pill-light)] transition-all duration-200 hover:bg-white active:scale-[0.98] focus-ring sm:w-auto"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send an Email</span>
                </a>

                <a
                  href="/resume/Prince_Kumar.pdf"
                  download="Prince_Kumar.pdf"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-border-default bg-bg-void/70 px-7 text-[0.92rem] font-medium tracking-[-0.01em] text-text-primary backdrop-blur-md transition-all duration-200 hover:border-border-accent hover:bg-bg-elevated active:scale-[0.98] focus-ring sm:w-auto"
                >
                  <Download className="h-4 w-4 text-accent-300" />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* Direct Contact Channels */}
              <div className="mt-10 grid w-full max-w-5xl grid-cols-1 gap-3.5 md:grid-cols-3">
                {CONTACT_CHANNELS.map((channel) => {
                  const Icon = channel.icon;
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noopener noreferrer' : undefined}
                      aria-label={channel.ariaLabel}
                      className="group flex flex-col items-start gap-2 rounded-2xl border border-border-subtle bg-bg-void/65 p-5 text-left backdrop-blur-md transition-all duration-200 hover:border-border-accent/70 hover:bg-bg-elevated/80 active:scale-[0.98] focus-ring"
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-border-default bg-white/[0.04] text-accent-300 transition-colors group-hover:border-border-accent/60 group-hover:bg-accent-500/10">
                          <Icon className="h-4 w-4" />
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-text-tertiary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-300" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-tertiary">
                        {channel.label}
                      </span>
                      <span className="w-full break-all text-[0.82rem] font-medium text-text-primary lg:break-normal lg:text-sm">
                        {channel.value}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
