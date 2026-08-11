/**
 * profile.ts
 * Every piece of personal, editable content lives here — name, bio, links,
 * skills, projects, timeline. Components read from this file; they never
 * hardcode copy. Edit this file to update the whole site.
 *
 * Anything marked PLACEHOLDER should be replaced with real info before
 * shipping — nothing here is fabricated data, links, or achievements.
 */

export const identity = {
  name: 'Jashwanth Varma P R',
  shortName: 'Jashwanth Varma',
  tagline: 'Building Digital Experiences. Creating Opportunities. Helping People Grow.',
  roles: ['Student', 'Developer', 'Creator'],
  location: 'SRM Institute of Science and Technology', // PLACEHOLDER — confirm campus/city if needed
};

export const seo = {
  title: 'Jashwanth Varma P R | Developer • Freelancer • Creator',
  description:
    'Portfolio of Jashwanth Varma P R — an engineering student at SRM Institute of Science and Technology, coding enthusiast, web developer, freelancer, and aspiring youth personal-growth mentor.',
};

export const hero = {
  label: 'STUDENT • DEVELOPER • CREATOR',
  headingLines: ['Jashwanth', 'Varma P R'],
  headline: 'Coding ideas into experiences and turning ambition into action.',
  description:
    "I'm an engineering student at SRM Institute of Science and Technology, passionate about coding, web development, freelancing, and helping young people build themselves for the future.",
  primaryCta: { label: 'Explore My Work', href: '#projects' },
  secondaryCta: { label: "Let's Work Together", href: '#contact' },
};

export const about = {
  heading: 'More Than Just Code.',
  paragraphs: [
    "I'm currently pursuing my engineering journey at SRM Institute of Science and Technology. My interests revolve around coding, web development, technology, freelancing, and continuous self-improvement.",
    "Alongside building technical skills, I'm interested in helping young people grow — in their skills, confidence, discipline, career direction, learning habits, digital presence, and personal growth.",
  ],
  identityCards: [
    { index: '01', label: 'Student' },
    { index: '02', label: 'Developer' },
    { index: '03', label: 'Freelancer' },
    { index: '04', label: 'Growth Explorer' },
  ],
};

export type SkillCategory = {
  title: string;
  skills: { name: string; description: string }[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: 'Development',
    skills: [
      { name: 'HTML', description: 'Semantic, accessible markup as the foundation of every build.' },
      { name: 'CSS', description: 'Layout, responsiveness, and visual polish.' },
      { name: 'JavaScript', description: 'Interactivity and logic across the front end.' },
      { name: 'Responsive Web Design', description: 'Designing for every screen, not just desktop.' },
      { name: 'Modern UI Development', description: 'Building clean, component-driven interfaces.' },
    ],
  },
  {
    title: 'Programming',
    skills: [
      { name: 'Python', description: 'General-purpose scripting and problem solving.' },
      { name: 'Problem Solving', description: 'Breaking down problems into buildable pieces.' },
      { name: 'Programming Fundamentals', description: 'Data structures, logic, and core CS thinking.' },
    ],
  },
  {
    title: 'Creative / Digital',
    skills: [
      { name: 'UI/UX', description: 'Designing experiences people actually enjoy using.' },
      { name: 'Portfolio Development', description: 'Building sites that communicate identity, not just info.' },
      { name: 'Digital Experiences', description: 'Blending design and code into something memorable.' },
    ],
  },
  {
    title: 'Future Exploration',
    skills: [
      { name: 'AI', description: 'Actively exploring how AI tools fit into modern development.' },
      { name: 'Emerging Technologies', description: 'Staying curious about what comes next.' },
      { name: 'Entrepreneurship', description: 'Learning how to turn ideas into real things.' },
      { name: 'Personal Development', description: 'Applying growth principles to my own journey first.' },
    ],
  },
];

export type ProjectCategory = 'WEB' | 'AI' | 'CODING' | 'EXPERIMENTS';

export type Project = {
  id: string;
  name: string;
  description: string;
  stack: string[];
  category: ProjectCategory;
  githubUrl?: string; // PLACEHOLDER — add real repo link
  liveUrl?: string; // PLACEHOLDER — add real live link if deployed
  isPlaceholder: boolean;
};

export const projects: Project[] = [
  {
    id: 'placeholder-1',
    name: 'Project Title (Placeholder)',
    description:
      'A short description of this project goes here — what it does, what problem it solves, and what makes it worth a look. Replace with a real project.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    category: 'WEB',
    githubUrl: '#',
    liveUrl: undefined,
    isPlaceholder: true,
  },
  {
    id: 'placeholder-2',
    name: 'Project Title (Placeholder)',
    description:
      'Another short project description. Swap this out with a real coding or web project once ready to showcase.',
    stack: ['Python'],
    category: 'CODING',
    githubUrl: '#',
    liveUrl: undefined,
    isPlaceholder: true,
  },
  {
    id: 'placeholder-3',
    name: 'Project Title (Placeholder)',
    description:
      'A placeholder entry for an experiment, prototype, or exploration project — replace with something real when available.',
    stack: ['JavaScript'],
    category: 'EXPERIMENTS',
    githubUrl: '#',
    liveUrl: undefined,
    isPlaceholder: true,
  },
];

export const projectFilters: ('ALL' | ProjectCategory)[] = ['ALL', 'WEB', 'AI', 'CODING', 'EXPERIMENTS'];

export const freelance = {
  heading: "Have an Idea? Let's Build It.",
  description:
    "I'm interested in helping individuals, startups, creators, and small businesses bring their digital projects to life.",
  services: [
    'Portfolio Websites',
    'Business Websites',
    'Landing Pages',
    'Frontend Development',
    'UI Implementation',
    'Website Redesign',
    'Personal Branding Websites',
    'Basic Web Solutions',
  ],
  cta: { label: 'Start a Project', href: '#contact' },
};

export const growth = {
  heading: 'Build Yourself Before You Build Everything Else.',
  description:
    "I'm working toward creating content and resources around personal growth and guidance for young people — covering discipline, career direction, skill development, confidence, productivity, learning, technology, and financial awareness.",
  cards: [
    { title: 'Mindset', description: 'Build the right mental framework.' },
    { title: 'Skills', description: 'Develop skills that create opportunities.' },
    { title: 'Discipline', description: 'Turn intentions into consistent action.' },
    { title: 'Direction', description: 'Understand where you want to go.' },
    { title: 'Execution', description: 'Stop planning forever. Start building.' },
  ],
};

export type JourneyMilestone = {
  title: string;
  subtitle: string;
  description: string;
};

export const journey: JourneyMilestone[] = [
  {
    title: 'Engineering Student',
    subtitle: 'SRM Institute of Science and Technology',
    description: 'Began my engineering journey, laying the foundation for everything since.',
  },
  {
    title: 'Coding Journey',
    subtitle: 'Learning to build',
    description: 'Started learning programming fundamentals and problem solving.',
  },
  {
    title: 'Web Development',
    subtitle: 'Front-end focus',
    description: 'Moved into HTML, CSS, JavaScript, and modern UI development.',
  },
  {
    title: 'Projects & Exploration',
    subtitle: 'Building to learn',
    description: 'Building projects to apply and deepen what I learn.',
  },
  {
    title: 'Freelancing',
    subtitle: 'Opening up to real work',
    description: 'Exploring freelance opportunities to build real things for real people.',
  },
  {
    title: 'Personal Growth Initiative',
    subtitle: 'Helping others grow',
    description: 'Starting to shape ideas around helping young people grow alongside my own journey.',
  },
];

export const contact = {
  heading: "Let's Create Something.",
  subheading: 'Have an idea, project, opportunity, or simply want to connect?',
  cta: 'Send Message',
};

export const socials = {
  github: '#', // PLACEHOLDER — add real GitHub URL
  linkedin: '#', // PLACEHOLDER — add real LinkedIn URL
  instagram: '#', // PLACEHOLDER — add real Instagram URL
  email: 'mailto:your-email@example.com', // PLACEHOLDER — add real email
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Freelance', href: '#freelance' },
  { label: 'Growth', href: '#growth' },
  { label: 'Contact', href: '#contact' },
];

export const footer = {
  line: 'Code. Create. Grow.',
  copyright: `© ${new Date().getFullYear()} Jashwanth Varma P R. All rights reserved.`,
};
