import type { CategorySlug, ServiceEntry } from './types';
import { categoryServices } from './categories';
import { filmProductionA } from './film-production-a';
import { filmProductionB } from './film-production-b';
import { eventServices } from './event-services';
import { brandingMarketingA } from './branding-marketing-a';
import { brandingMarketingB } from './branding-marketing-b';
import { productLaunchesA } from './product-launches-a';
import { productLaunchesB } from './product-launches-b';

export type { ServiceEntry, CategorySlug, FaqItem, WorkflowStep } from './types';
export { categoryServices } from './categories';

export const detailServices: ServiceEntry[] = [
  ...filmProductionA,
  ...filmProductionB,
  ...eventServices,
  ...brandingMarketingA,
  ...brandingMarketingB,
  ...productLaunchesA,
  ...productLaunchesB,
];

export const allServices: ServiceEntry[] = [...categoryServices, ...detailServices];

export function getService(slug: string): ServiceEntry | undefined {
  return allServices.find((s) => s.slug === slug);
}

export function getCategory(slug: CategorySlug): ServiceEntry {
  const c = categoryServices.find((s) => s.slug === slug);
  if (!c) throw new Error(`Unknown service category: ${slug}`);
  return c;
}

export function servicesInCategory(slug: CategorySlug): ServiceEntry[] {
  return detailServices.filter((s) => s.category === slug);
}

export function serviceHref(slug: string): string {
  return `/services/${slug}/`;
}
