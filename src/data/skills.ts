import type { LucideIcon } from 'lucide-react';
import {
  Braces,
  Container as ContainerIcon,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  KeyRound,
  Layers,
  LayoutTemplate,
  Network,
  Palette,
  Send,
  Server,
  ShieldCheck,
  Table2,
  Terminal,
  TestTube2,
  Workflow,
  Binary,
  Boxes,
  Gauge,
  HardDrive,
} from 'lucide-react';

export interface SkillEntry {
  name: string;
  icon: LucideIcon;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  icon: LucideIcon;
  skills: SkillEntry[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    icon: Terminal,
    skills: [
      { name: 'C++', icon: Binary },
      { name: 'JavaScript', icon: Braces },
      { name: 'Python', icon: FileCode2 },
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend Development',
    icon: LayoutTemplate,
    skills: [
      { name: 'React.js', icon: Layers },
      { name: 'HTML', icon: Globe },
      { name: 'CSS', icon: Palette },
    ],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend Development',
    icon: Server,
    skills: [
      { name: 'Node.js', icon: Server },
      { name: 'Express.js', icon: Workflow },
      { name: 'REST APIs', icon: Network },
      { name: 'JWT Authentication', icon: KeyRound },
    ],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases',
    icon: Database,
    skills: [
      { name: 'PostgreSQL', icon: Database },
      { name: 'MongoDB', icon: Boxes },
      { name: 'MySQL', icon: Table2 },
    ],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Developer Tools',
    icon: GitBranch,
    skills: [
      { name: 'Git', icon: GitBranch },
      { name: 'GitHub', icon: Github },
      { name: 'GitHub Actions', icon: Workflow },
      { name: 'Docker', icon: ContainerIcon },
      { name: 'Postman', icon: Send },
      { name: 'Vitest', icon: TestTube2 },
    ],
  },
  {
    id: 'core-cs',
    index: '06',
    title: 'Core Computer Science',
    icon: Cpu,
    skills: [
      { name: 'Data Structures & Algorithms', icon: Binary },
      { name: 'Object-Oriented Design', icon: Boxes },
      { name: 'Complexity Analysis', icon: Gauge },
      { name: 'DBMS', icon: Database },
      { name: 'Operating Systems', icon: HardDrive },
      { name: 'Computer Networks', icon: ShieldCheck },
    ],
  },
];
