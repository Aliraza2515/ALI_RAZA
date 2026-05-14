import type { ExperienceItem } from '@/types';

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'consultancy-outfit',
    company: 'Consultancy Outfit',
    role: 'Full Stack Developer',
    start: 'May 2023',
    end: 'Present',
    current: true,
    summary:
      'Shipping scalable, production-grade web apps end-to-end — React/Next on the front, NestJS microservices on the back.',
    highlights: [
      'Engineered React/Next applications serving production users at scale.',
      'Cut page load times ~20% via code splitting, lazy loading, and data-fetching tuning.',
      'Designed REST APIs in Node.js / Express / NestJS with clean architecture.',
      'Implemented JWT auth and RBAC for secure multi-tenant systems.',
      'Built event-driven microservices using NestJS + RabbitMQ for decoupled, fault-tolerant comms.',
      'Optimized MongoDB schema and queries for high-throughput workloads.',
    ],
    stack: ['React', 'Next.js', 'NestJS', 'Node.js', 'MongoDB', 'RabbitMQ', 'Docker'],
  },
  {
    id: 'arzung',
    company: 'Arzung Software House',
    role: 'React.js Developer',
    start: 'Jan 2023',
    end: 'May 2023',
    summary:
      'Built responsive React applications and reusable UI primitives, contributing to frontend standards in an agile team.',
    highlights: [
      'Built responsive web apps with React, JavaScript, HTML5, and CSS3.',
      'Developed reusable UI components integrated across the team codebase.',
      'Contributed to code reviews and improved frontend coding standards.',
    ],
    stack: ['React', 'JavaScript', 'HTML5', 'CSS3'],
  },
];

export const EDUCATION = [
  {
    degree: 'BS Computer Science',
    school: 'University of Montgomery, Sahiwal',
    period: '2018 — 2022',
  },
  {
    degree: 'Intermediate · Computer Science',
    school: 'Superior College, Sahiwal',
    period: '2016 — 2018',
  },
];
