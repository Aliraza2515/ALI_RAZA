import type { Counter } from '@/types';

export const SKILLS = {
  Frontend: ['React.js', 'Next.js', 'Redux Toolkit', 'RTK Query', 'Tailwind CSS', 'Material UI'],
  Backend: ['Node.js', 'NestJS', 'Express.js', 'Microservices'],
  Databases: ['MongoDB', 'Mongoose'],
  Messaging: ['RabbitMQ'],
  'API & Security': ['REST APIs', 'JWT Auth', 'RBAC'],
  Tools: ['Git', 'GitHub', 'Docker', 'Postman', 'Jira', 'Figma'],
  AI: ['ChatGPT', 'Claude AI', 'Claude Code', 'Cursor AI', 'GitHub Copilot'],
} as const;

export const TECH_ORBIT = [
  'React',
  'Next.js',
  'TypeScript',
  'NestJS',
  'Node.js',
  'MongoDB',
  'RabbitMQ',
  'Docker',
  'Tailwind',
  'MUI',
  'Redux',
  'GSAP',
] as const;

export const COUNTERS: Counter[] = [
  { label: 'Years building', value: 3, suffix: '+' },
  { label: 'Production apps', value: 12, suffix: '+' },
  { label: 'Load-time reduction', value: 20, suffix: '%' },
  { label: 'Microservices shipped', value: 8, suffix: '+' },
];
