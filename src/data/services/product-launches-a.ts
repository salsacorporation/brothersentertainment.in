import type { ServiceEntry } from './types';
import { categoryImages } from './types';

export const productLaunchesA: ServiceEntry[] = [
  {
    slug: 'product-photography',
    kind: 'service',
    category: 'product-launch-promotions',
    title: 'Product Photography',
    h1: 'Product Photography',
    short: 'Studio and lifestyle product photography for e-commerce, campaigns and print.',
    metaTitle: 'Product Photography Services | Studio & Lifestyle Shoots | Brothers Entertainment',
    metaDescription:
      'Product photography by Brothers Entertainment: studio product shots, lifestyle and model product photography, retouching and image sets for e-commerce, print and campaigns.',
    image: '/images/services/product-photography-1200.jpg',
    imageAlt: 'A photographer taking a close-up photograph of a cosmetic product in the studio.',
    intro: [
      'Product photography has to make the product look clear, accurate and desirable. Brothers Entertainment photographs products in a controlled studio setting and in lifestyle contexts, for e-commerce listings, catalogues, advertising and social media.',
      'Each shoot is planned around the product’s key features: the pack design, the label, the texture, the colour and the way the product is used.',
    ],
    includes: [
      'Studio product photography on white, grey and colour backgrounds',
      'Lifestyle and contextual product photography',
      'Product photography with models',
      'Flat-lay and creative composition shots',
      'Packshot sets for e-commerce and catalogues',
      'Professional lighting and studio setups',
      'High-end retouching and colour correction',
      'Image sets sized for web, print and social media',
    ],
    applications: [
      'E-commerce and marketplace product listings',
      'Product catalogues and brochures',
      'Advertising campaigns and print media',
      'Social media and digital creative',
      'Product launch collateral',
      'Packaging and point-of-sale displays',
    ],
    approach: [
      'Before the camera is set up, the team studies the product and decides the look: the background, the surface, the props, the angle and the light that will best show it.',
      'Shots are composed to highlight the label and features, and retouched to remove distractions while keeping the product accurate. The final set is delivered in the sizes each channel needs.',
    ],
    workflow: [
      { title: 'Product brief', text: 'Review the product, its key features and the intended use of the images.' },
      { title: 'Shoot plan', text: 'Agree the shot list, backgrounds, props and model requirements.' },
      { title: 'Photography', text: 'Photograph the product with controlled studio lighting.' },
      { title: 'Selection', text: 'Share a selection of frames for client approval.' },
      { title: 'Retouching', text: 'Retouch, colour correct and prepare final images.' },
      { title: 'Delivery', text: 'Supply images in web, print and social formats.' },
    ],
    deliverables: [
      'Retouched product photographs in print and web resolution',
      'E-commerce-ready images on white background',
      'Lifestyle and model images where in scope',
      'Sizes for social media and digital ads',
      'Source image files where agreed',
    ],
    related: ['product-videography', 'model-shoots', 'product-launches', 'branding'],
    faqs: [
      {
        q: 'How many products can be photographed in one session?',
        a: 'The number depends on the products, the number of angles and shots per product, and the setup changes. The shot list is agreed before the session so the schedule is realistic.',
      },
      {
        q: 'Can you photograph products for an online store?',
        a: 'Yes. This is one of the most common uses. Images are delivered in the sizes and formats e-commerce platforms and marketplaces need.',
      },
      {
        q: 'Do you provide the products for the shoot?',
        a: 'No. The client supplies the products and any packaging to be photographed. The team provides the studio, lighting, props and photography.',
      },
    ],
    projectSlugs: ['naught-gabru'],
  },
  {
    slug: 'product-videography',
    kind: 'service',
    category: 'product-launch-promotions',
    title: 'Product Videography',
    h1: 'Product Videography',
    short: 'Product videos and demonstration films that show the product in use and explain its benefits.',
    metaTitle: 'Product Videography & Product Video Production | Brothers Entertainment',
    metaDescription:
      'Product videography by Brothers Entertainment: product videos, demonstration films, promotional product films and social cut-downs for launches and campaigns.',
    image: '/images/services/product-videography-1200.jpg',
    imageAlt: 'A small crew filming a product on a tabletop set with studio lighting.',
    intro: [
      'A product video lets the buyer see the product in motion: how it looks, how it works and how it is used. Brothers Entertainment produces product videos and demonstration films for launches, e-commerce pages and social media campaigns.',
      'The work includes studio product videos, demonstration films and promotional films that can be combined with model shots and animation.',
    ],
    includes: [
      'Studio product videos and packshots in motion',
      'Product demonstration and how-to films',
      'Promotional product films',
      'Product videos with models',
      'Macro and slow-motion product details',
      'Motion graphics and text overlays',
      'Voice-over and sound design',
      'Vertical and square cut-downs for social media',
    ],
    applications: [
      'E-commerce product pages and marketplaces',
      'Product launch campaigns',
      'Social media advertising and reels',
      'Trade and exhibition displays',
      'Product demonstration for sales teams',
      'Marketplace and catalogue videos',
    ],
    approach: [
      'The film is planned around the single idea the product needs to communicate. The team writes a short treatment, prepares the shot list and sets up the studio to capture the product at its best.',
      'The edit combines product shots, demonstration footage and graphics, and adds sound to finish the film. The master video is then adapted to the aspect ratios each platform requires.',
    ],
    workflow: [
      { title: 'Brief', text: 'Understand the product, the audience and the message of the video.' },
      { title: 'Script and shot list', text: 'Write the video treatment and shot list.' },
      { title: 'Studio or location shoot', text: 'Film product shots, demonstrations and model footage.' },
      { title: 'Post-production', text: 'Edit, grade, add graphics, music and voice-over.' },
      { title: 'Review', text: 'Share the draft and apply the client’s feedback.' },
      { title: 'Delivery', text: 'Supply the master and platform-specific versions.' },
    ],
    deliverables: [
      'Final product video in agreed formats',
      'Vertical and square social media versions',
      'Demonstration or how-to version where in scope',
      'Thumbnail frames and stills',
      'Project files archived for future edits',
    ],
    related: ['product-photography', 'model-shoots', 'product-launches', 'animation'],
    faqs: [
      {
        q: 'How long is a typical product video?',
        a: 'Most product videos run between fifteen seconds and two minutes, depending on where the video will be used. E-commerce and social versions are usually shorter, while demonstration films can be longer.',
      },
      {
        q: 'Can you combine product video with 3D animation?',
        a: 'Yes. Animated product visuals can be combined with live-action footage to explain features that are hard to show with a camera alone.',
      },
      {
        q: 'Can you film a demonstration with a model?',
        a: 'Yes. Model shoots can be combined with product videography to show the product being used.',
      },
    ],
    projectSlugs: ['namaste-india'],
  },
];
