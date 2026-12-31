import type { PhotoName } from './photos';

export type Brand = { name: string; logo?: string; mark?: string; sample?: boolean };
export type Plan = { name: string; photo: PhotoName; rate: number; forWho: string; badge?: string; items: string[] };
export type Testimonial = { words: string; name: string; photo?: string; place: string; home?: PhotoName };
export type Project = { place: string; title: string; size: string; photo: PhotoName };

export type SiteConfig = {
  name: string;
  tagline: string;
  city: string;
  phone: string;
  phone2: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  social: Record<string, string>;
  brands: Brand[];
  planLines: string[];
  plans: Plan[];
  split: Record<string, number>;
  guarantee: [period: string, title: string, text: string, photo?: PhotoName][];
  testimonials: Testimonial[];
  projects: Project[];
  milestones: [stage: string, share: number, done: string][];
  faqs: [question: string, answer: string, topic: string][];
};
