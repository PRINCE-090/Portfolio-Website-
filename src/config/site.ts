export interface NavItem {
  id: string;
  label: string;
  href: string;
  /** True once the corresponding section component is implemented in the DOM. */
  implemented: boolean;
}

export const SITE_CONFIG = {
  name: 'Prince Kumar',
  wordmark: 'PRINCE',
  monogram: 'PK',
  education: 'Third-year Computer Science Engineering student (AI & ML)',
  university: 'Chandigarh University',
  cgpa: '8.2',
  availability: 'Open to SWE & Full-Stack Internships',
  tagline: 'AI/ML & Full-Stack Engineering',
  description:
    "I'm Prince Kumar, a Computer Science Engineering student passionate about building impactful software, solving complex problems, and exploring intelligent technologies.",
  technicalIdentity: [
    'Software Development',
    'Full-Stack Engineering',
    'Data Structures & Algorithms',
    'Artificial Intelligence & Machine Learning',
  ],
  /**
   * Primary navigation links (native anchor links to matching section IDs).
   * Flip `implemented` to `true` as each section is built and added to App.tsx.
   */
  navItems: [
    { id: 'home', label: 'Home', href: '#home', implemented: true },
    { id: 'about', label: 'About', href: '#about', implemented: true },
    { id: 'skills', label: 'Skills', href: '#skills', implemented: true },
    { id: 'projects', label: 'Projects', href: '#projects', implemented: true },
    { id: 'experience', label: 'Experience', href: '#experience', implemented: true },
    { id: 'contact', label: 'Contact', href: '#contact', implemented: true },
  ] satisfies NavItem[],
  /**
   * Verified social, contact & resume links.
   */
  links: {
    resume: '/resume/Prince_Kumar.pdf',
    resumeFileName: 'Prince_Kumar.pdf',
    github: 'https://github.com/PRINCE-090',
    linkedin: 'https://www.linkedin.com/in/--prince--kumar/',
    email: 'mailto:prince902390@gmail.com',
    emailAddress: 'prince902390@gmail.com',
  },
} as const;
