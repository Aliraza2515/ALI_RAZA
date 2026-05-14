import type { ReactNode } from 'react';

export interface Project {
  id: string;
  title: string;
  role: string;
  status?: 'live' | 'ongoing' | 'archived';
  tagline: string;
  description: string;
  highlights: string[];
  tech: string[];
  cover: string;
  accent: string;
  liveUrl?: string;
  githubUrl?: string;
  videoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location?: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  category: string;
  items: { name: string; icon?: ReactNode; level?: number }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar?: string;
}

export interface Counter {
  label: string;
  value: number;
  suffix?: string;
}
