import {
  Award,
  BookOpen,
  Calendar,
  Compass,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { SectionShell } from '@/components/layout/SectionShell';
import { AnimatedCounter, Reveal } from '@/components/motion';
import { Badge, Card, Divider, SectionHeading } from '@/components/ui';
import { SITE_CONFIG } from '@/config/site';

const ACADEMIC_DETAILS = [
  {
    label: 'University',
    value: SITE_CONFIG.university,
    icon: GraduationCap,
  },
  {
    label: 'Degree',
    value: 'B.E. Computer Science Engineering',
    icon: BookOpen,
  },
  {
    label: 'Specialization',
    value: 'AI & ML',
    icon: Sparkles,
  },
  {
    label: 'CGPA',
    value: `${SITE_CONFIG.cgpa} / 10`,
    icon: Award,
    accent: true,
  },
  {
    label: 'Expected Graduation',
    value: '2028',
    icon: Calendar,
  },
] as const;

const ENGINEERING_FOCUS = [
  {
    index: '01',
    title: 'Practical Software Solutions',
    description:
      'Turning concepts into clean, maintainable applications with thoughtful architecture.',
  },
  {
    index: '02',
    title: 'Problem-Solving Fundamentals',
    description:
      'Building sharp algorithmic thinking through consistent Data Structures & Algorithms practice.',
  },
  {
    index: '03',
    title: 'Systems & Intelligence',
    description:
      'Understanding how backend systems scale while exploring Artificial Intelligence & Machine Learning.',
  },
] as const;

export function About() {
  return (
    <SectionShell id="about" aria-labelledby="about-heading" className="scroll-mt-20">
      {/* Subtle ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-[420px] w-[420px] translate-x-1/3 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(16, 185, 129, 0.28) 0%, transparent 70%)',
        }}
      />

      <Container size="wide" className="relative z-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Narrative Column */}
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                id="about-heading"
                eyebrow="ABOUT ME"
                title="Building Software. Solving Problems. Learning Continuously."
              />
            </Reveal>

            <Reveal
              delay={0.08}
              className="mt-8 space-y-5 text-[0.98rem] leading-[1.78] text-text-secondary sm:text-[1.04rem]"
            >
              <p>
                I&apos;m Prince Kumar, a third-year Computer Science Engineering
                student specializing in Artificial Intelligence and Machine
                Learning at Chandigarh University.
              </p>
              <p>
                I enjoy building practical software solutions, solving
                challenging DSA problems, and understanding how systems work
                behind the scenes.
              </p>
              <p>
                My goal is to become a strong software engineer by combining
                problem-solving fundamentals with hands-on engineering
                experience.
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-10">
              <Divider />
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {ENGINEERING_FOCUS.map((item) => (
                  <div key={item.index} className="flex flex-col gap-2">
                    <span className="font-mono text-[11px] text-accent-400">
                      {item.index}
                    </span>
                    <h3 className="font-display text-[0.98rem] font-semibold leading-snug tracking-tight text-text-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-tertiary">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Academic Dossier Card Column */}
          <div className="lg:col-span-5 lg:pt-2">
            <Reveal delay={0.12} scale={0.97}>
              <div className="relative">
                {/* Refined top-edge emerald accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px left-1/2 z-10 h-px w-3/5 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent-400/55 to-transparent"
                />

                <Card
                  padding="none"
                  className="border-border-default bg-gradient-to-b from-bg-elevated/75 via-bg-surface/90 to-bg-canvas/95"
                >
                  {/* Card Header */}
                  <div className="flex items-center justify-between border-b border-border-subtle px-6 py-4 sm:px-7">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-border-accent bg-accent-500/10 text-accent-300">
                        <Compass className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-text-primary">
                          Academic Profile
                        </p>
                        <p className="font-mono text-[11px] text-text-tertiary">
                          undergraduate / cse-aiml
                        </p>
                      </div>
                    </div>
                    <Badge variant="accent" dot className="text-[11px]">
                      Year 3
                    </Badge>
                  </div>

                  {/* Academic Facts List */}
                  <dl className="divide-y divide-border-subtle px-6 sm:px-7">
                    {ACADEMIC_DETAILS.map((detail) => {
                      const Icon = detail.icon;
                      const isAccent = 'accent' in detail && detail.accent;
                      return (
                        <div
                          key={detail.label}
                          className="flex items-start justify-between gap-4 py-4"
                        >
                          <dt className="flex items-center gap-2.5 text-sm text-text-tertiary">
                            <Icon className="h-4 w-4 shrink-0 text-accent-400/85" />
                            <span>{detail.label}</span>
                          </dt>
                          <dd
                            className={
                              isAccent
                                ? 'text-right font-display text-lg font-semibold tracking-tight text-gradient-accent'
                                : 'text-right text-sm font-medium text-text-primary'
                            }
                          >
                            {isAccent ? (
                              <AnimatedCounter
                                value={Number(SITE_CONFIG.cgpa)}
                                decimals={1}
                                suffix=" / 10"
                                duration={1.0}
                              />
                            ) : (
                              detail.value
                            )}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>

                  {/* Card Footer */}
                  <div className="border-t border-border-subtle bg-white/[0.015] px-6 py-4 sm:px-7">
                    <p className="font-mono text-[11px] leading-relaxed text-text-tertiary">
                      Focused on strong CS fundamentals, clean full-stack
                      engineering, and applied AI/ML systems.
                    </p>
                  </div>
                </Card>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
