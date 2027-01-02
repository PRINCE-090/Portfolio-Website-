import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { Reveal } from '@/components/motion';
import { SITE_CONFIG } from '@/config/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-bg-void/95">
      <Container size="wide" className="py-10 sm:py-12">
        <Reveal y={14} duration={0.6}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Identity */}
          <div className="flex flex-col gap-2">
            <a
              href="#home"
              className="inline-flex w-fit items-baseline gap-0.5 font-display text-lg font-bold tracking-[-0.04em] text-text-primary focus-ring"
              aria-label="Back to top"
            >
              <span>{SITE_CONFIG.wordmark}</span>
              <span aria-hidden="true" className="text-accent-400">
                .
              </span>
            </a>
            <p className="text-xs leading-relaxed text-text-tertiary">
              {SITE_CONFIG.name} · B.E. CSE (AI &amp; ML),{' '}
              {SITE_CONFIG.university}
            </p>
          </div>

          {/* Section Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {SITE_CONFIG.navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-xs font-medium text-text-secondary transition-colors hover:text-text-primary focus-ring"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Profile & Resume Links */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={SITE_CONFIG.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Prince Kumar on GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-white/[0.03] text-text-secondary transition-colors hover:border-border-default hover:text-text-primary focus-ring"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Prince Kumar on LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-white/[0.03] text-text-secondary transition-colors hover:border-border-default hover:text-text-primary focus-ring"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.links.email}
              aria-label={`Email Prince Kumar at ${SITE_CONFIG.links.emailAddress}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-white/[0.03] text-text-secondary transition-colors hover:border-border-default hover:text-text-primary focus-ring"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="/resume/Prince_Kumar.pdf"
              download="Prince_Kumar.pdf"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border-default bg-bg-surface/80 px-3.5 text-xs font-medium text-text-primary transition-colors hover:border-border-accent hover:bg-bg-elevated focus-ring"
            >
              <Download className="h-3.5 w-3.5 text-accent-300" />
              <span>Resume</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-border-subtle pt-6 text-[11px] text-text-tertiary sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-mono">
            Built with React, TypeScript &amp; Tailwind CSS
          </p>
        </div>
        </Reveal>
      </Container>
    </footer>
  );
}
