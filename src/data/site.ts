// Central business information for Brothers Entertainment.
// All contact details are taken from the official company profile.

export const site = {
  name: 'Brothers Entertainment',
  domain: 'brothersentertainment.in',
  url: 'https://brothersentertainment.in',
  tagline: 'Creative production & event management',
  description:
    'Brothers Entertainment is a creative production and event management company with more than ten years of expertise in films, events, branding and product promotions.',
  phoneDisplay: '+91 98385 56646',
  phoneRaw: '+919838556646',
  email: 'info@brothersentertainment.in',
  logo: '/images/brand/logo.png',
  logo2x: '/images/brand/logo@2x.png',
  logoWidth: 344,
  logoHeight: 55,
  logoAlt: 'Brothers Entertainment',
  ogImage: '/images/general/og-image.jpg',
  offices: [
    {
      label: 'Corporate Office',
      lines: ['1009, 10th Floor, Tower B', 'Unitech Cyber Park', 'Gurugram, Haryana', 'India'],
      mapQuery: 'Unitech Cyber Park, Tower B, Gurugram, Haryana, India',
    },
    {
      label: 'Registered Office',
      lines: ['LGF, S. No. 21 & 22', 'Udayan Plaza, Eldeco Udayan', 'Raebareli Road', 'Lucknow-16, India'],
      mapQuery: 'Udayan Plaza, Eldeco Udayan, Raebareli Road, Lucknow, Uttar Pradesh, India',
    },
  ],
  experienceStatement: 'More than ten years of expertise in production and event management',
} as const;

export type Office = (typeof site.offices)[number];

export function mapLink(office: Office): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`;
}

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us/' },
  { label: 'Services', href: '/services/' },
  { label: 'Portfolio', href: '/portfolio/' },
  { label: 'Clients', href: '/clients/' },
  { label: 'Our Process', href: '/our-process/' },
  { label: 'Contact Us', href: '/contact-us/' },
];

export const primaryCategories = [
  { slug: 'film-production', title: 'Films & Production', href: '/services/film-production/' },
  { slug: 'event-management', title: 'Event Management', href: '/services/event-management/' },
  { slug: 'branding-marketing', title: 'Branding & Marketing', href: '/services/branding-marketing/' },
  { slug: 'product-launch-promotions', title: 'Product Launches & Promotions', href: '/services/product-launch-promotions/' },
];

export const policyLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms & Conditions', href: '/terms-and-conditions/' },
  { label: 'Cookie Policy', href: '/cookie-policy/' },
  { label: 'Disclaimer', href: '/disclaimer/' },
  { label: 'Copyright Policy', href: '/copyright-policy/' },
  { label: 'Cancellation & Refund Policy', href: '/cancellation-refund-policy/' },
  { label: 'Accessibility Statement', href: '/accessibility-statement/' },
  { label: 'Sitemap', href: '/sitemap/' },
];
