import { ArrowRight, Briefcase, Clock, Users } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { SectionShell } from '@/components/layout/SectionShell';
import { Reveal } from '@/components/motion/Reveal';
import { Badge, Card, SectionHeading } from '@/components/ui';

const CONTRIBUTIONS = [
  'Worked on a CA Portal automation project.',
  'Developed and worked on Selenium-based web scraping automation.',
  'Reduced the processing time per CIN from approximately 8–10 minutes to 3–4 minutes.',
  'Contributed to project execution and coordination as Project Leader.',
] as const;

export function Experience() {
  return (
    <SectionShell
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20"
    >
      {/* Subtle left ambient emerald wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/3 h-[380px] w-[420px] -translate-x-1/3 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(16, 185, 129, 0.26) 0%, transparent 70%)',
        }}
      />

      <Container size="wide" className="relative z-10">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            eyebrow="EXPERIENCE"
            title="Building Experience Beyond the Classroom."
          />
        </Reveal>

        <Reveal delay={0.08} scale={0.985} className="mt-12">
          <div className="relative pl-6 sm:pl-9">
            {/* Vertical timeline rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-accent-400/70 via-border-default to-transparent sm:left-[11px]"
            />

            {/* Timeline node */}
            <span
              aria-hidden="true"
              className="absolute left-0 top-7 flex h-4 w-4 items-center justify-center rounded-full border border-accent-400/60 bg-bg-void sm:left-1 sm:h-[1.125rem] sm:w-[1.125rem]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
            </span>

            <div className="relative">
              {/* Top-edge emerald shimmer */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-px left-1/2 z-10 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent-400/50 to-transparent"
              />

              <Card
                interactive
                padding="lg"
                className="border-border-default bg-gradient-to-br from-bg-elevated/80 via-bg-surface/92 to-bg-canvas"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
                  {/* Left: Role, Company & Contributions */}
                  <div className="flex flex-col gap-5 lg:col-span-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-2xl font-semibold tracking-tight text-gradient-light sm:text-[1.75rem]">
                            Full-Stack Developer Intern
                          </h3>
                          <Badge variant="accent" dot>
                            Internship
                          </Badge>
                        </div>
                        <p className="mt-1.5 inline-flex items-center gap-2 font-display text-base font-medium text-text-secondary">
                          <Briefcase className="h-4 w-4 text-accent-400" />
                          <span>Medharvix</span>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="mono">
                          <Clock className="h-3 w-3 text-accent-400" />
                          2 months
                        </Badge>
                        <Badge variant="outline" className="text-text-primary">
                          <Users className="h-3 w-3 text-accent-400" />
                          Project Leader
                        </Badge>
                      </div>
                    </div>

                    <div className="h-px w-full bg-border-subtle" />

                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-tertiary">
                        Key Contributions
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {CONTRIBUTIONS.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-text-secondary"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right: Highlighted Measurable Impact Card */}
                  <div className="lg:col-span-4">
                    <div className="rounded-2xl border border-border-accent/35 bg-gradient-to-b from-accent-500/[0.08] to-bg-void/90 p-5 sm:p-6">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-300">
                        Measured Impact
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                        Processing time per CIN in the CA Portal automation
                        workflow:
                      </p>

                      <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-border-subtle bg-bg-void/80 px-4 py-3.5">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-text-tertiary">
                            Before
                          </p>
                          <p className="mt-1 font-display text-lg font-semibold text-text-secondary sm:text-xl">
                            8–10 min
                          </p>
                        </div>

                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-accent-400"
                        />

                        <div className="text-right">
                          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent-300">
                            After
                          </p>
                          <p className="mt-1 font-display text-lg font-semibold text-gradient-accent sm:text-xl">
                            3–4 min
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 font-mono text-[11px] leading-relaxed text-text-tertiary">
                        Approximate reduction achieved through Selenium-based
                        web scraping automation.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
