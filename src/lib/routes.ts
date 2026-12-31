import { allServices } from '../data/services';
import { portfolioCategories, projects } from '../data/projects';
import { policyLinks } from '../data/site';

export interface RouteEntry {
  path: string;
  label: string;
  lastmod?: string;
}

export const coreRoutes: RouteEntry[] = [
  { path: '/', label: 'Home' },
  { path: '/about-us/', label: 'About Us' },
  { path: '/services/', label: 'Services' },
  { path: '/portfolio/', label: 'Portfolio' },
  { path: '/clients/', label: 'Clients' },
  { path: '/our-process/', label: 'Our Process' },
  { path: '/faq/', label: 'FAQ' },
  { path: '/contact-us/', label: 'Contact Us' },
];

export const portfolioRoutes: RouteEntry[] = [
  { path: '/portfolio/', label: 'All Work' },
  ...portfolioCategories.map((c) => ({ path: `/portfolio/${c.slug}/`, label: c.label })),
];

export const projectRoutes: RouteEntry[] = projects
  .filter((p) => p.page)
  .map((p) => ({ path: `/portfolio/work/${p.slug}/`, label: p.title }));

export const serviceRoutes: RouteEntry[] = allServices.map((s) => ({
  path: `/services/${s.slug}/`,
  label: s.title,
}));

export const policyRoutes: RouteEntry[] = policyLinks.map((p) => ({ path: p.href, label: p.label }));

/** All indexable public routes, in a stable order. */
export const allRoutes: RouteEntry[] = [
  ...coreRoutes,
  ...serviceRoutes,
  ...portfolioRoutes.slice(1),
  ...projectRoutes,
  ...policyRoutes,
];
