import { site, nav } from '../data/site';

export const abs = (path: string): string => new URL(path, site.url).href;

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    url: `${site.url}/`,
    logo: {
      '@type': 'ImageObject',
      url: abs(site.logo),
      width: site.logoWidth,
      height: site.logoHeight,
    },
    image: abs(site.ogImage),
    description: site.description,
    email: site.email,
    telephone: site.phoneRaw,
    address: site.offices.map((o) => ({
      '@type': 'PostalAddress',
      streetAddress: o.lines.slice(0, 3).join(', '),
      addressLocality: o.label === 'Corporate Office' ? 'Gurugram' : 'Lucknow',
      addressRegion: o.label === 'Corporate Office' ? 'Haryana' : 'Uttar Pradesh',
      addressCountry: 'IN',
      name: o.label,
    })),
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: site.phoneRaw,
        email: site.email,
        contactType: 'customer service',
        availableLanguage: ['en', 'hi'],
      },
    ],
    knowsAbout: [
      'Film production',
      'Corporate films',
      'Documentary films',
      'Advertising films',
      '2D animation',
      '3D animation',
      'Event management',
      'Event fabrication',
      'Live streaming',
      'Branding',
      'Digital marketing',
      'Product photography',
    ],
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: `${site.url}/`,
    name: site.name,
    publisher: { '@id': `${site.url}/#organization` },
    inLanguage: 'en-IN',
  };
}

export function webPageSchema(opts: { title: string; description: string; path: string; type?: string }) {
  const url = abs(opts.path);
  return {
    '@context': 'https://schema.org',
    '@type': opts.type || 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.title,
    description: opts.description,
    isPartOf: { '@id': `${site.url}/#website` },
    about: { '@id': `${site.url}/#organization` },
    inLanguage: 'en-IN',
    primaryImageOfPage: opts.type === 'ContactPage' || opts.type === 'AboutPage' ? abs(site.ogImage) : undefined,
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.href),
    })),
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string; category?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    serviceType: opts.name,
    provider: { '@id': `${site.url}/#organization` },
    areaServed: { '@type': 'Country', name: 'India' },
    ...(opts.category ? { category: opts.category } : {}),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function imageObjectSchema(opts: { url: string; caption: string; width?: number; height?: number }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    contentUrl: abs(opts.url),
    url: abs(opts.url),
    caption: opts.caption,
    ...(opts.width ? { width: opts.width } : {}),
    ...(opts.height ? { height: opts.height } : {}),
  };
}

export { nav };
