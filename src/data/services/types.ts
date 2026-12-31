export interface FaqItem {
  q: string;
  a: string;
}

export interface WorkflowStep {
  title: string;
  text: string;
}

export interface ServiceEntry {
  /** URL slug below /services/ */
  slug: string;
  /** 'category' = one of the four primary service pages, 'service' = a detailed sub-service page */
  kind: 'category' | 'service';
  /** Primary category slug this entry belongs to (its own slug for categories) */
  category: CategorySlug;
  title: string;
  h1: string;
  /** Short line used on cards and in menus */
  short: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  intro: string[];
  includes: string[];
  applications: string[];
  approach: string[];
  workflow: WorkflowStep[];
  deliverables: string[];
  /** Slugs of other services shown as related links */
  related: string[];
  faqs: FaqItem[];
  /** Slugs of projects from src/data/projects.ts */
  projectSlugs: string[];
  /** Extra keyword line for SEO, kept natural */
  focus?: string;
}

export type CategorySlug =
  | 'film-production'
  | 'event-management'
  | 'branding-marketing'
  | 'product-launch-promotions';

export const categoryImages = {
  film: '/images/services/film-set.jpg',
  event: '/images/services/event-stage.jpg',
  brand: '/images/services/branding-desk.jpg',
  product: '/images/services/product-studio.jpg',
  animation: '/images/services/animation-suite.jpg',
  streaming: '/images/services/live-streaming.jpg',
  camera: '/images/general/cinema-camera.jpg',
  studio: '/images/general/studio-light.jpg',
  clapper: '/images/general/clapperboard.jpg',
  hero: '/images/general/hero-cinema.jpg',
} as const;
