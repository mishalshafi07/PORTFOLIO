export interface Project {
  id: string;
  title: string;
  category: 'AI & ML' | 'Cyber Security' | 'Java Desktop' | 'Full Stack';
  shortDescription: string;
  fullDescription: string;
  image: string;
  technologies: string[];
  features: string[];
  architectureDetails: string;
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface SkillCategory {
  categoryName: string;
  icon: string;
  skills: { name: string; level: number }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  type: string;
  responsibilities: string[];
  skillsUsed: string[];
  highlights?: string;
  certificateUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  category: string;
  description: string;
  year: string;
  badge?: string;
}

export interface LeadershipRole {
  id: string;
  role: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface Language {
  name: string;
  proficiency: string;
  percentage: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}
