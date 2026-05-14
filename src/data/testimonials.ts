import type { Testimonial } from '@/types';

// Placeholder testimonials — swap in real quotes when collected.
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Engineering Lead',
    role: 'Tech Lead',
    company: 'Consultancy Outfit',
    quote:
      'Ali consistently ships production-grade work — clean architecture, thoughtful API design, and a real eye for performance. The 20% load-time win on our core app was his.',
  },
  {
    id: 't2',
    name: 'Product Manager',
    role: 'PM',
    company: 'Fintech Client',
    quote:
      'He moves fast without breaking trust. The transactions module he owns powers our most sensitive flows and it just works.',
  },
  {
    id: 't3',
    name: 'Senior Backend Engineer',
    role: 'Peer',
    company: 'Microservices Team',
    quote:
      'Strong systems instincts. His RabbitMQ + NestJS work decoupled half our hot path and made on-call quiet.',
  },
  {
    id: 't4',
    name: 'Frontend Architect',
    role: 'Peer',
    company: 'Internal Tools',
    quote:
      'Reusable component thinking, accessible UIs, and a feel for motion. Rare combo on a backend-leaning engineer.',
  },
];
