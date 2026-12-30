import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { MOTION_EASE } from '@/components/motion/Reveal';
import { SITE_CONFIG } from '@/config/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';
import { cn } from '@/lib/cn';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolled(20);
  const sectionIds = useMemo(
    () =>
      SITE_CONFIG.navItems
        .filter((item) => item.implemented)
        .map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(sectionIds, 'home');

  // Lock body scroll and support Escape key when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-text-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-text-inverse focus:outline-none"
      >
        Skip to content
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-300',
          scrolled
            ? 'border-b border-border-subtle bg-bg-void/78 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        )}
      >
        <Container size="wide">
          <nav
            aria-label="Primary navigation"
            className="flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]"
          >
            {/* Wordmark */}
            <a
              href="#home"
              className="group inline-flex items-baseline gap-0.5 rounded-md font-display text-lg font-bold tracking-[-0.04em] text-text-primary transition-opacity hover:opacity-90 focus-ring sm:text-xl"
              aria-label="Prince Kumar Home"
            >
              <span>{SITE_CONFIG.wordmark}</span>
              <span
                aria-hidden="true"
                className="text-accent-400 transition-transform duration-200 group-hover:scale-125"
              >
                .
              </span>
            </a>

            {/* Desktop Center Nav Pill */}
            <div className="hidden items-center gap-1 rounded-full border border-border-subtle bg-bg-surface/65 p-1 backdrop-blur-lg md:flex">
              {SITE_CONFIG.navItems.map((item) => {
                const isActive = item.implemented && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    aria-disabled={!item.implemented || undefined}
                    title={
                      item.implemented
                        ? undefined
                        : `${item.label} section is not implemented yet`
                    }
                    className={cn(
                      'relative rounded-full px-4 py-1.5 text-[0.84rem] font-medium transition-colors duration-200 focus-ring',
                      isActive
                        ? 'text-text-primary'
                        : item.implemented
                          ? 'text-text-secondary hover:text-text-primary'
                          : 'text-text-tertiary hover:text-text-secondary'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-indicator"
                        transition={{ duration: 0.28, ease: MOTION_EASE }}
                        className="absolute inset-0 -z-10 rounded-full border border-border-default bg-white/[0.08]"
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2.5">
              <a
                href="/resume/Prince_Kumar.pdf"
                download="Prince_Kumar.pdf"
                className="hidden h-9 items-center gap-1.5 rounded-full border border-border-default bg-bg-surface/80 px-4 text-xs font-medium text-text-primary backdrop-blur-md transition-all duration-200 hover:border-border-accent hover:bg-bg-elevated focus-ring sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5 text-accent-300" />
                <span>Resume</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation-menu"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-bg-surface/80 text-text-primary backdrop-blur-md transition-colors hover:border-border-default hover:bg-bg-elevated focus-ring md:hidden"
              >
                {mobileOpen ? (
                  <X className="h-4.5 w-4.5" />
                ) : (
                  <Menu className="h-4.5 w-4.5" />
                )}
              </button>
            </div>
          </nav>
        </Container>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-bg-void/70 backdrop-blur-sm md:hidden"
              aria-hidden="true"
            />
            <motion.div
              key="mobile-nav-panel"
              id="mobile-navigation-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.26, ease: MOTION_EASE }}
              className="fixed inset-x-4 top-[4.75rem] z-50 rounded-[var(--radius-card)] border border-border-default bg-bg-surface/95 p-5 shadow-2xl backdrop-blur-2xl md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {SITE_CONFIG.navItems.map((item, idx) => {
                  const isActive = item.implemented && activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.22,
                        delay: idx * 0.04,
                        ease: MOTION_EASE,
                      }}
                    >
                      <a
                        href={item.href}
                        onClick={handleNavClick}
                        aria-current={isActive ? 'page' : undefined}
                        aria-disabled={!item.implemented || undefined}
                        title={
                          item.implemented
                            ? undefined
                            : `${item.label} section is not implemented yet`
                        }
                        className={cn(
                          'flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors focus-ring',
                          isActive
                            ? 'border border-border-accent bg-accent-500/10 text-text-primary'
                            : item.implemented
                              ? 'border border-transparent text-text-secondary hover:bg-white/[0.04] hover:text-text-primary'
                              : 'border border-transparent text-text-tertiary hover:bg-white/[0.03] hover:text-text-secondary'
                        )}
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className="font-mono text-[11px] text-text-tertiary"
                        >
                          {item.implemented ? `0${idx + 1}` : 'Soon'}
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-4 border-t border-border-subtle pt-4">
                <a
                  href="/resume/Prince_Kumar.pdf"
                  download="Prince_Kumar.pdf"
                  onClick={handleNavClick}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-text-primary text-sm font-medium text-text-inverse transition-colors hover:bg-white focus-ring"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
