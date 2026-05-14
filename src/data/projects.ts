import type { Project } from '@/types';

export const PROJECTS: Project[] = [
  {
    id: 'cosmonyx',
    title: 'CosmonyX',
    role: 'Full Stack Developer',
    status: 'ongoing',
    tagline: 'Fintech rails for fiat & crypto transactions.',
    description:
      'A fintech platform handling secure fiat transfers, fiat-to-crypto conversions, and crypto transfers via trusted third-party providers.',
    highlights: [
      'Architected the transactions module spanning fiat and crypto rails.',
      'Integrated Scrypt Swiss, OpenPayd, and Utila for payments, banking, and wallet ops.',
      'Designed secure, high-performance REST APIs guaranteeing transaction integrity.',
    ],
    tech: ['NestJS', 'Node.js', 'MongoDB', 'RabbitMQ', 'Docker', 'REST'],
    cover: '/projects/cosmonyx.svg',
    accent: '#7c5cff',
  },
  {
    id: 'consulgenix',
    title: 'Consulgenix',
    role: 'Full Stack Engineer',
    tagline: 'AI chatbot with training activity intelligence.',
    description:
      'An AI-powered platform combining a real-time chat interface with model training activity logs for intelligent, observable conversations.',
    highlights: [
      'Designed the chat screen UI for a fluid, real-time experience.',
      'Built chat handling APIs for conversation flow, message storage, and AI comms.',
      'Implemented JWT auth + RBAC and training activity logging pipelines.',
    ],
    tech: ['Next.js', 'NestJS', 'MongoDB', 'JWT', 'RBAC', 'Socket'],
    cover: '/projects/consulgenix.svg',
    accent: '#22d3ee',
  },
  {
    id: 'identity-gram',
    title: 'Identity Gram',
    role: 'Full Stack Developer',
    tagline: 'KYC / KYB compliance, end-to-end.',
    description:
      'Digital identity & compliance platform combining biometric auth, NFC, AI risk scoring, and registry screening for global enterprises.',
    highlights: [
      'Designed KYC & KYB verification APIs for identity and business workflows.',
      'Integrated Sumsub for document verification, biometrics, and compliance screening.',
      'Built robust verification, status-tracking, and provider-bridge logic.',
    ],
    tech: ['NestJS', 'Node.js', 'MongoDB', 'Sumsub', 'REST', 'RBAC'],
    cover: '/projects/identitygram.svg',
    accent: '#f472b6',
  },
  {
    id: 'agentic-creed',
    title: 'Agentic Creed',
    role: 'Frontend Engineer',
    tagline: 'Tickets, workflows, dashboards — composable.',
    description:
      'Multi-module ticket and workflow platform with automations, rewards, and customizable dashboards & forms for adaptable operations.',
    highlights: [
      'Designed workflow automations enabling cross-module automated processes.',
      'Built dynamic custom forms with configurable fields.',
      'Developed customizable dashboards with reusable components and rich visualizations.',
    ],
    tech: ['React', 'Next.js', 'Redux Toolkit', 'RTK Query', 'MUI', 'Tailwind'],
    cover: '/projects/agentic.svg',
    accent: '#a78bfa',
  },
  {
    id: 'people-creed',
    title: 'People Creed',
    role: 'Frontend Engineer',
    tagline: 'HR operations under one roof.',
    description:
      'An all-in-one HR platform covering onboarding, performance tracking, attendance, and productivity in a unified system.',
    highlights: [
      'Worked on the Clock Log module integrating time-tracking APIs.',
      'Built the attendance management UI for check-ins, check-outs, and patterns.',
      'Designed interactive charts visualizing attendance and productivity insights.',
    ],
    tech: ['React', 'Next.js', 'Redux Toolkit', 'Tailwind', 'MUI'],
    cover: '/projects/people.svg',
    accent: '#34d399',
  },
];
