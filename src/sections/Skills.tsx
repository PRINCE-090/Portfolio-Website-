import { Container } from '@/components/layout/Container';
import { SectionShell } from '@/components/layout/SectionShell';
import { Reveal } from '@/components/motion/Reveal';
import { TechEcosystem } from '@/components/skills/TechEcosystem';
import { Card, SectionHeading } from '@/components/ui';
import { SKILL_CATEGORIES } from '@/data/skills';

export function Skills() {
  return (
    <SectionShell id="skills" aria-labelledby="skills-heading" className="scroll-mt-20">
      {/* Subtle centered emerald ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[760px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.22) 0%, transparent 70%)',
        }}
      />

      <Container size="wide" className="relative z-10">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="skills-heading"
            eyebrow="TECHNICAL EXPERTISE"
            title="Technologies I Work With."
            description="A structured overview of the languages, frameworks, tools, and core computer science foundations I build with."
          />
          <p className="shrink-0 whitespace-nowrap font-mono text-xs text-text-tertiary sm:pb-1.5">
            {SKILL_CATEGORIES.length} core domains
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const CategoryIcon = category.icon;
            return (
              <Reveal
                key={category.id}
                delay={idx * 0.06}
                scale={0.97}
                className="h-full"
              >
                <Card
                  interactive
                  padding="md"
                  className="group flex h-full flex-col gap-5"
                >
                  {/* Category Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border-default bg-bg-elevated text-accent-300 transition-colors duration-200 group-hover:border-border-accent group-hover:bg-accent-500/10">
                        <CategoryIcon className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.14em] text-text-tertiary">
                          {category.index}
                        </span>
                        <h3 className="font-display text-[1.02rem] font-semibold tracking-tight text-text-primary">
                          {category.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Hairline divider */}
                  <div className="h-px w-full bg-border-subtle" />

                  {/* Skills Grid (no percentage bars or fabricated ratings) */}
                  <ul className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const SkillIcon = skill.icon;
                      return (
                        <li
                          key={skill.name}
                          className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-white/[0.03] px-3 py-1.5 text-[0.81rem] font-medium text-text-secondary transition-colors duration-200 group-hover:border-border-default hover:!border-border-accent/70 hover:bg-accent-500/[0.08] hover:text-text-primary"
                        >
                          <SkillIcon
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0 text-accent-400/90"
                          />
                          <span>{skill.name}</span>
                        </li>
                      );
                    })}
                  </ul>
                </Card>
              </Reveal>
            );
          })}
        </div>

        {/* Interactive Hub-and-Spoke Technology Ecosystem */}
        <TechEcosystem />
      </Container>
    </SectionShell>
  );
}
