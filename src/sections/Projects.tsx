import { ArrowUpRight, Award, Github } from 'lucide-react';
import { Container } from '@/components/layout/Container';
import { SectionShell } from '@/components/layout/SectionShell';
import { AnimatedCounter, Reveal } from '@/components/motion';
import { AlgoSenseLayeredWorkflow } from '@/components/projects/AlgoSenseLayeredWorkflow';
import {
  NetInspectVisual,
  RetinExVisual,
} from '@/components/projects/ProjectVisuals';
import { Badge, Card, SectionHeading } from '@/components/ui';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '@/data/projects';

function renderVisual(variant: PortfolioProject['visualVariant']) {
  switch (variant) {
    case 'algosense':
      return <AlgoSenseLayeredWorkflow />;
    case 'retinex':
      return <RetinExVisual />;
    case 'netinspect':
      return <NetInspectVisual />;
  }
}

function renderMetricValue(value: string) {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return value;
  const numeric = Number(match[1]);
  const suffix = match[2] ?? '';
  const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;
  return (
    <AnimatedCounter
      value={numeric}
      decimals={decimals}
      suffix={suffix}
      duration={1.05}
    />
  );
}

export function Projects() {
  const featuredProject = PORTFOLIO_PROJECTS.find((p) => p.featured);
  const secondaryProjects = PORTFOLIO_PROJECTS.filter((p) => !p.featured);

  return (
    <SectionShell
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-12 h-[480px] w-[600px] translate-x-1/4 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.24) 0%, transparent 70%)',
        }}
      />

      <Container size="wide" className="relative z-10">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="SELECTED PROJECTS"
            title="Engineering Solutions Through Code."
            description="From intelligent classification systems to backend infrastructure and network engineering, these projects reflect my approach to solving real-world technical problems."
          />
        </Reveal>

        <div className="mt-12 flex flex-col gap-6">
          {/* Primary Featured Project: ALGO-SENSE */}
          {featuredProject && (
            <Reveal delay={0.06} scale={0.985}>
              <div className="relative">
                {/* Refined top-edge emerald shimmer */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-px left-1/2 z-10 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent-400/60 to-transparent"
                />

                <Card
                  interactive
                  padding="none"
                  className="border-border-default bg-gradient-to-br from-bg-elevated/85 via-bg-surface/95 to-bg-canvas"
                >
                  <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10">
                    {/* Left Narrative Column */}
                    <div className="flex flex-col gap-5 lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Badge variant="accent" dot>
                          Featured Project · {featuredProject.index}
                        </Badge>
                        <span className="font-mono text-[11px] text-text-tertiary">
                          {featuredProject.category}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-gradient-light sm:text-4xl">
                          {featuredProject.title}
                        </h3>
                        <p className="mt-3 text-[0.98rem] leading-[1.7] text-text-secondary">
                          {featuredProject.description}
                        </p>
                      </div>

                      {/* Key Features */}
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-tertiary">
                          {featuredProject.highlightsLabel}
                        </p>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {featuredProject.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm leading-snug text-text-secondary"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-1.5">
                        {featuredProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-border-subtle bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* GitHub CTA */}
                      <div className="pt-1">
                        <a
                          href={featuredProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${featuredProject.title} on GitHub`}
                          className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/80 bg-text-primary px-6 text-sm font-medium text-text-inverse shadow-[var(--shadow-pill-light)] transition-all duration-200 hover:bg-white active:scale-[0.98] focus-ring"
                        >
                          <Github className="h-4 w-4" />
                          <span>View on GitHub</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      </div>
                    </div>

                    {/* Right Custom Visual + Verified Benchmarks */}
                    <div className="flex flex-col gap-4 lg:col-span-6">
                      {renderVisual(featuredProject.visualVariant)}

                      {featuredProject.metrics && (
                        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                          {featuredProject.metrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="rounded-xl border border-border-subtle bg-bg-void/70 px-3.5 py-3"
                            >
                              <p className="whitespace-nowrap font-display text-lg font-semibold tracking-tight text-gradient-accent sm:text-xl">
                                {renderMetricValue(metric.value)}
                              </p>
                              <p className="mt-0.5 font-mono text-[10px] leading-tight text-text-tertiary">
                                {metric.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </div>
            </Reveal>
          )}

          {/* Secondary Projects Grid: RetinEx & NetInspect */}
          <div className="grid gap-6 lg:grid-cols-2">
            {secondaryProjects.map((project, idx) => (
              <Reveal key={project.id} delay={0.1 + idx * 0.08} scale={0.98} className="h-full">
                <Card
                  interactive
                  padding="lg"
                  className="flex h-full flex-col gap-5"
                >
                  {/* Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="mono">
                      Project {project.index}
                    </Badge>
                    <span className="font-mono text-[11px] text-text-tertiary">
                      {project.category}
                    </span>
                  </div>

                  {/* Custom Technical Illustration */}
                  {renderVisual(project.visualVariant)}

                  {/* Title & Description */}
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-gradient-light">
                      {project.title}
                    </h3>
                    {project.role && (
                      <p className="mt-1 font-mono text-[11px] text-teal-300/90">
                        Role: {project.role}
                      </p>
                    )}
                    <p className="mt-2.5 text-sm leading-[1.7] text-text-secondary">
                      {project.description}
                    </p>
                  </div>

                  {/* Verified Achievement (RetinEx) */}
                  {project.achievement && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-teal-400/20 bg-teal-500/[0.06] px-3.5 py-2.5">
                      <Award className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" />
                      <p className="text-xs leading-relaxed text-teal-100/90">
                        {project.achievement}
                      </p>
                    </div>
                  )}

                  {/* Highlights */}
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-tertiary">
                      {project.highlightsLabel}
                    </p>
                    <ul className="mt-2.5 space-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm leading-snug text-text-secondary"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400/80"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Scope note (honest disclaimer) */}
                  {project.disclaimer && (
                    <p className="text-[11px] leading-relaxed text-text-tertiary">
                      {project.disclaimer}
                    </p>
                  )}

                  {/* Footer pinned to bottom */}
                  <div className="mt-auto flex flex-col gap-4 border-t border-border-subtle pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border-subtle bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="group inline-flex h-10 items-center gap-2 rounded-full border border-border-default bg-bg-surface/80 px-5 text-xs font-medium text-text-primary transition-all duration-200 hover:border-border-accent hover:bg-bg-elevated active:scale-[0.98] focus-ring"
                      >
                        <Github className="h-3.5 w-3.5 text-accent-300" />
                        <span>View on GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
