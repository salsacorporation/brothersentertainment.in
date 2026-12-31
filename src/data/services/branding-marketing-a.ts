import type { ServiceEntry } from './types';
import { categoryImages } from './types';

export const brandingMarketingA: ServiceEntry[] = [
  {
    slug: 'branding',
    kind: 'service',
    category: 'branding-marketing',
    title: 'Branding',
    h1: 'Branding & Creative Identity',
    short: 'Brand identity, logo systems, campaign visuals and brand guidelines that hold across media.',
    metaTitle: 'Branding Services & Creative Identity Design | Brothers Entertainment',
    metaDescription:
      'Branding services by Brothers Entertainment: brand identity, logo and visual system, campaign key visuals, brand guidelines and marketing collateral.',
    image: '/images/services/branding-1200.jpg',
    imageAlt: 'Printed brand collateral, cards and mockups arranged on a studio table.',
    intro: [
      'A brand is more than a logo. Brothers Entertainment builds creative identities that define how an organisation looks, speaks and is remembered across print, video and digital media.',
      'The branding service covers identity design, campaign visuals and brand guidelines, and connects directly with the production team that will bring the brand to life in films and events.',
    ],
    includes: [
      'Brand identity and logo design',
      'Colour palette, typography and visual language',
      'Brand guidelines and usage rules',
      'Campaign key visuals and creative concepts',
      'Print collateral: brochures, standees, posters, packaging',
      'Social media templates and creative assets',
      'Brand films and promotional videos',
      'Event branding and stage visuals',
    ],
    applications: [
      'New brand launches and identity refreshes',
      'Government and institutional campaign branding',
      'Product branding and packaging',
      'Event and summit branding',
      'Corporate communication and annual reports',
      'Digital and social media brand presence',
    ],
    approach: [
      'Branding work starts with understanding: who the organisation serves, what it stands for and how it needs to be seen. The team translates this into a visual identity that is distinctive and practical to use.',
      'The identity is then tested across real applications, from a business card to a stage backdrop and a social post, so that the brand stays consistent wherever it appears.',
    ],
    workflow: [
      { title: 'Discovery', text: 'Understand the organisation, its audience, values and competitors.' },
      { title: 'Strategy', text: 'Define the brand positioning, message and personality.' },
      { title: 'Identity design', text: 'Design the logo, colour, typography and visual elements.' },
      { title: 'Applications', text: 'Apply the identity to stationery, campaigns, digital and events.' },
      { title: 'Guidelines', text: 'Prepare brand guidelines for consistent future use.' },
      { title: 'Handover', text: 'Deliver source files and usage instructions.' },
    ],
    deliverables: [
      'Logo and identity system in all required formats',
      'Brand guideline document',
      'Campaign key visuals and templates',
      'Print and digital collateral where in scope',
      'Social media creative assets',
      'Source files for future use',
    ],
    related: ['digital-marketing', 'web-development', 'advertising-films', 'product-photography'],
    faqs: [
      {
        q: 'Can you refresh our logo instead of designing a new one?',
        a: 'Yes. The team can refine an existing identity to modernise it while keeping the recognition the brand has already built.',
      },
      {
        q: 'Will we receive the source files for our brand?',
        a: 'Yes. The agreed source files are handed over so that your team or other vendors can use the identity correctly.',
      },
      {
        q: 'Do you design the branding and produce the campaign too?',
        a: 'Yes. Branding, campaign visuals, films and digital marketing are offered by the same team, so the identity carries through every asset.',
      },
    ],
    projectSlugs: ['pacs-digitization'],
  },
  {
    slug: 'web-development',
    kind: 'service',
    category: 'branding-marketing',
    title: 'Web Development',
    h1: 'Website Development',
    short: 'Fast, responsive corporate websites designed around the brand and built to be easy to maintain.',
    metaTitle: 'Website Development Services | Corporate Websites | Brothers Entertainment',
    metaDescription:
      'Website development by Brothers Entertainment: responsive corporate websites, portfolio and institutional sites, designed around the brand and built for speed and accessibility.',
    image: '/images/services/web-development-1200.jpg',
    imageAlt: 'A laptop showing code on its screen on a clean wooden desk with a notebook.',
    intro: [
      'A website is often the first place a customer or partner meets a brand. Brothers Entertainment designs and develops responsive websites that present the organisation clearly, load quickly and work on every device.',
      'The service covers corporate websites, institutional sites, portfolio and campaign pages, built with the brand identity created by the same team.',
    ],
    includes: [
      'Website structure and page planning',
      'Responsive design for mobile, tablet and desktop',
      'Brand-consistent graphics and content layout',
      'Portfolio, gallery and project pages',
      'Contact and enquiry forms',
      'Search engine basics: page titles, descriptions, sitemap',
      'Accessibility and performance review',
      'Domain, hosting and launch support',
    ],
    applications: [
      'Corporate and institutional websites',
      'Portfolio and creative studio sites',
      'Campaign and programme microsites',
      'Event and summit websites',
      'NGO and public programme sites',
      'Personal brand and professional sites',
    ],
    approach: [
      'The site is planned before it is designed. The team maps the pages, the content and the user journey, then designs a layout that keeps the most important information easy to find.',
      'Development focuses on clean structure, fast loading, mobile-first layouts and clear navigation. After launch, the site can be updated with new content without redesigning it.',
    ],
    workflow: [
      { title: 'Planning', text: 'Define the site goal, pages, content and structure.' },
      { title: 'Design', text: 'Create the layout and visual design in line with the brand.' },
      { title: 'Development', text: 'Build the responsive pages and interactive features.' },
      { title: 'Content', text: 'Populate text, images and media; review quality.' },
      { title: 'Testing', text: 'Check links, forms, responsiveness and performance.' },
      { title: 'Launch', text: 'Connect the domain, publish the site and hand over access.' },
    ],
    deliverables: [
      'Responsive website with all agreed pages',
      'Contact and enquiry forms',
      'SEO basics: titles, descriptions, sitemap, robots file',
      'Analytics setup where agreed',
      'Content management guidance or access',
      'Launch and domain support',
    ],
    related: ['ecommerce-development', 'digital-marketing', 'branding', 'product-photography'],
    faqs: [
      {
        q: 'Can you redesign an existing website?',
        a: 'Yes. The team can redesign an existing site, improve its structure and content, and migrate it to a modern responsive build.',
      },
      {
        q: 'Will I be able to update content myself?',
        a: 'Where an editable content setup is part of the scope, your team receives guidance on how to update text, images and new pages.',
      },
      {
        q: 'Do you also host the website?',
        a: 'Hosting can be arranged with a suitable provider based on the site’s needs. The team will recommend an option and support the launch.',
      },
    ],
    projectSlugs: [],
  },
];
