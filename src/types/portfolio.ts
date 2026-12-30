export type SkillCategoryId =
  | 'languages'
  | 'frontend'
  | 'backend'
  | 'aiml'
  | 'databases'
  | 'tools';

export interface SkillItem {
  name: string;
  category: SkillCategoryId;
  level?: 'Core' | 'Proficient' | 'Familiar';
}

export interface ProjectLink {
  label: string;
  url: string;
  type: 'github' | 'live' | 'case-study' | 'paper';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  techStack: string[];
  category: 'Full-Stack' | 'AI/ML' | 'Systems' | 'Tooling';
  featured: boolean;
  links: ProjectLink[];
  period?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: 'Internship' | 'Research' | 'Open Source' | 'Leadership' | 'Project';
  summary: string;
  highlights: string[];
  techStack?: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Certification' | 'Award' | 'Hackathon' | 'Academic';
  description?: string;
  credentialUrl?: string;
}

export interface CodingProfileItem {
  id: string;
  platform: string;
  handle: string;
  url: string;
  description?: string;
}
