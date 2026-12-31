import type { ServiceEntry } from './types';
import { categoryImages } from './types';

export const brandingMarketingB: ServiceEntry[] = [
  {
    slug: 'ecommerce-development',
    kind: 'service',
    category: 'branding-marketing',
    title: 'E-commerce Development',
    h1: 'E-commerce Development',
    short: 'Online store development with product catalogues, payment setup and brand-consistent design.',
    metaTitle: 'E-commerce Development Services | Online Store Development | Brothers Entertainment',
    metaDescription:
      'E-commerce development by Brothers Entertainment: online store design and development, product catalogue setup, payment and shipping integration and store launch support.',
    image: categoryImages.product,
    imageAlt: 'A product photography setup with a product on a white sweep and studio lighting for an online catalogue.',
    intro: [
      'An online store has to be easy to browse, easy to buy from and true to the brand. Brothers Entertainment develops e-commerce stores for businesses that want to sell online with a professional presence.',
      'The service covers store design, product catalogue setup, payment and shipping configuration, and the product photography needed to make the catalogue look its best.',
    ],
    includes: [
      'E-commerce store design and development',
      'Product catalogue structure and upload',
      'Product photography and image optimisation',
      'Payment gateway configuration',
      'Shipping and tax settings',
      'Order, customer and inventory setup',
      'Mobile-first responsive store layout',
      'Store launch and team guidance',
    ],
    applications: [
      'Retail and D2C product brands',
      'Food, agriculture and FMCG products',
      'Fashion and lifestyle brands',
      'Handicraft and cooperative product stores',
      'Institutional and catalogue-based ordering',
    ],
    approach: [
      'The store is built around the catalogue and the customer journey: how a buyer discovers a product, compares options and completes a purchase. The layout keeps product photography, pricing and descriptions clear.',
      'The team configures the technical stack, tests the order flow and hands over the store with guidance so that the business can manage products and orders day to day.',
    ],
    workflow: [
      { title: 'Requirement study', text: 'Understand the products, catalogue size, payment and shipping needs.' },
      { title: 'Store design', text: 'Design the store layout, product pages and brand styling.' },
      { title: 'Development', text: 'Build the store, set up catalogue, payments and shipping.' },
      { title: 'Content', text: 'Photograph products, write descriptions and upload the catalogue.' },
      { title: 'Testing', text: 'Test orders, payments, mobile display and navigation.' },
      { title: 'Launch', text: 'Connect the domain, go live and hand over the store.' },
    ],
    deliverables: [
      'Responsive online store',
      'Product catalogue with images and descriptions',
      'Payment and shipping configuration',
      'Order and inventory setup',
      'Admin access and basic handling guidance',
      'Launch and domain support',
    ],
    related: ['web-development', 'product-photography', 'digital-marketing', 'branding'],
    faqs: [
      {
        q: 'Which e-commerce platforms do you work with?',
        a: 'The platform is chosen based on the catalogue size, budget and maintenance needs. The team will recommend a suitable option and explain the trade-offs before development starts.',
      },
      {
        q: 'Do you photograph the products for the store as well?',
        a: 'Yes. Product photography and product videography can be included so that the catalogue images are consistent and high quality.',
      },
      {
        q: 'Can you set up payment gateways for the store?',
        a: 'Yes. Payment gateway configuration and testing are part of the store setup. The business owner holds the payment account and credentials.',
      },
    ],
    projectSlugs: [],
  },
  {
    slug: 'digital-marketing',
    kind: 'service',
    category: 'branding-marketing',
    title: 'Digital Marketing',
    h1: 'Digital Marketing',
    short: 'Campaign planning, content production and digital promotion for brands and public programmes.',
    metaTitle: 'Digital Marketing Services | Campaigns & Content | Brothers Entertainment',
    metaDescription:
      'Digital marketing services by Brothers Entertainment: campaign planning, social media creative production, promotional content and digital campaign management for brands and programmes.',
    image: categoryImages.brand,
    imageAlt: 'A branding and marketing desk with colour swatches, printed layouts and a laptop showing a design workspace.',
    intro: [
      'Digital marketing turns a message into reach. Brothers Entertainment plans and produces digital campaigns for brands, institutions and public programmes, using strong creative content and a clear channel plan.',
      'Because creative production sits in the same team, the campaign’s films, photographs, graphics and copy can be produced together and published consistently across platforms.',
    ],
    includes: [
      'Digital campaign strategy and planning',
      'Social media content production',
      'Campaign films and promotional videos',
      'Graphic design for social media and digital ads',
      'Copywriting in English and Hindi',
      'Website and landing page content',
      'Email and WhatsApp campaign content',
      'Campaign review and reporting',
    ],
    applications: [
      'Campaigns for government and public programmes',
      'Product and seasonal promotions',
      'Brand awareness and lead generation',
      'Event promotion and registration campaigns',
      'Social media management for organisations',
      'Awareness programmes for cooperatives and rural audiences',
    ],
    approach: [
      'The campaign starts with the audience and the objective. The team decides what should be said, where it should appear and what kind of content will work best on each platform.',
      'Content is produced in monthly or campaign cycles: reels and short films, stills, carousels, posters and ad creatives. At the end of the campaign the performance is reviewed against the plan and the next cycle is adjusted accordingly.',
    ],
    workflow: [
      { title: 'Objective and audience', text: 'Define the campaign goal, target audience and channels.' },
      { title: 'Campaign plan', text: 'Prepare the content calendar, messaging and channel plan.' },
      { title: 'Content production', text: 'Produce films, photographs, graphics and copy.' },
      { title: 'Publishing', text: 'Publish content and run promotions on the agreed platforms.' },
      { title: 'Monitoring', text: 'Track engagement and campaign performance.' },
      { title: 'Review', text: 'Review results against the plan and refine the next cycle.' },
    ],
    deliverables: [
      'Digital campaign plan and content calendar',
      'Social media creatives and short-form videos',
      'Campaign films and advertisements',
      'Copywriting in English and Hindi',
      'Publishing schedule and campaign management',
      'Campaign performance summary where in scope',
    ],
    related: ['branding', 'web-development', 'advertising-films', 'product-videography'],
    faqs: [
      {
        q: 'Do you manage social media accounts as well as production?',
        a: 'Yes. Social media content production and account management can be included in the digital marketing scope.',
      },
      {
        q: 'Can you run campaigns in Hindi and regional languages?',
        a: 'Yes. Content is produced in the language that the target audience uses, with English and Hindi as common options.',
      },
      {
        q: 'Do you guarantee leads or sales from digital marketing?',
        a: 'No. Digital marketing outcomes depend on the audience, the offer, the channels and the budget. The team plans and manages the campaign but does not promise specific results.',
      },
    ],
    projectSlugs: ['pacs-digitization'],
  },
];
