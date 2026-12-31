// Portfolio inventory. Every entry is taken from the "Major Projects" pages
// of the official Brothers Entertainment company profile.
// Only projects with an original photograph from the profile carry an image.

export type ProjectCategory =
  | 'films'
  | 'corporate-films'
  | 'documentaries'
  | 'events'
  | 'live-streaming'
  | 'animation'
  | 'photography'
  | 'digital-marketing';

export interface Project {
  slug: string;
  title: string;
  client: string;
  summary: string;
  detail?: string;
  categories: ProjectCategory[];
  image?: string;
  imageAlt?: string;
  /** Set only for projects that have a dedicated detail page. */
  page?: boolean;
  featured?: boolean;
}

export const portfolioCategories: { slug: ProjectCategory; label: string; title: string; intro: string }[] = [
  {
    slug: 'films',
    label: 'Films',
    title: 'Film Production Work',
    intro:
      'Films produced by Brothers Entertainment for institutions, campaigns and corporate clients. The portfolio spans campaign films, corporate films, documentaries and animation.',
  },
  {
    slug: 'corporate-films',
    label: 'Corporate Films',
    title: 'Corporate Film Work',
    intro:
      'Corporate films and institutional films that present an organisation, its work and its milestones to employees, partners and the public.',
  },
  {
    slug: 'documentaries',
    label: 'Documentaries',
    title: 'Documentary Work',
    intro: 'Documentary films and documentary-style storytelling produced for organisations and special events.',
  },
  {
    slug: 'events',
    label: 'Events',
    title: 'Event Management Work',
    intro: 'Complete event assignments, from planning and stage design to fabrication, audiovisual production and execution.',
  },
  {
    slug: 'live-streaming',
    label: 'Live Streaming',
    title: 'Live Streaming Work',
    intro: 'Live streaming assignments for institutions, summits and event organisers, including multi-camera production and streaming.',
  },
  {
    slug: 'animation',
    label: 'Animation',
    title: 'Animation Work',
    intro: '2D and 3D animation work, including product and technical explainer animation.',
  },
  {
    slug: 'photography',
    label: 'Photography',
    title: 'Photography Work',
    intro: 'Product photography and model shoots produced for marketing and promotional use.',
  },
  {
    slug: 'digital-marketing',
    label: 'Digital Marketing',
    title: 'Digital Marketing Work',
    intro: 'Digital marketing assignments that combine creative production with campaign communication.',
  },
];

export const projects: Project[] = [
  {
    slug: 'what-if',
    title: '“What If” — A film for International Cooperative Alliance',
    client: 'International Cooperative Alliance',
    summary: 'A film produced for the International Cooperative Alliance, built around the question “What If”.',
    detail:
      'The International Cooperative Alliance works to promote the cooperative model worldwide. This film was produced for the Alliance as a storytelling piece, developed from concept and scripting through filming and post-production.',
    categories: ['films'],
    featured: true,
  },
  {
    slug: 'iffco-golden-jubilee',
    title: 'IFFCO Golden Jubilee',
    client: 'IFFCO',
    summary: 'A film produced for the IFFCO Golden Jubilee, marking fifty years of the cooperative fertiliser brand.',
    detail:
      'The film was created for the Golden Jubilee celebration of IFFCO, the Indian Farmers Fertiliser Cooperative. The assignment covered film production for the milestone event.',
    categories: ['films', 'corporate-films'],
    featured: true,
  },
  {
    slug: 'namaste-india',
    title: 'Namaste India — Independence Day campaign',
    client: 'Namaste India',
    summary: 'A campaign film produced for the Namaste India Independence Day campaign, featuring a brand film with a young child as the central character.',
    detail:
      'The Namaste India Independence Day campaign film was produced with a strong patriotic theme. The visual treatment combined a child in uniform with product placement, creating a campaign film suited to the Independence Day period. The photograph from the shoot is part of the original company profile.',
    categories: ['films'],
    image: '/images/projects/namaste-india.jpg',
    imageAlt: 'A child in uniform saluting beside a Namaste India product pack in the Independence Day campaign film.',
    page: true,
    featured: true,
  },
  {
    slug: 'lets-get-gudiya-into-school',
    title: 'Let’s Get Gudiya into School',
    client: 'Save the Children Foundation',
    summary: 'A social campaign film for Save the Children Foundation on the story of Gudiya, a seven-year-old child.',
    detail:
      'Produced for Save the Children Foundation, the film follows Gudiya, a seven-year-old girl, and makes the case for sending children to school. The film uses a real child’s daily life as its emotional centre.',
    categories: ['films', 'documentaries'],
    image: '/images/projects/save-the-children.jpg',
    imageAlt: 'A young girl in a red top sitting at a doorway with the on-screen caption “She works all day at home.”',
    page: true,
    featured: true,
  },
  {
    slug: 'ncc-event-2021',
    title: 'NCC Event 2021 — A film on the life of Shri Amit Shah',
    client: 'NCC Event 2021',
    summary: 'A documentary film produced for NCC Event 2021 on the life of Shri Amit Shah, Union Home and Cooperative Minister.',
    detail:
      'The film was produced for NCC Event 2021 and presents the life and journey of Shri Amit Shah. It is a biographical documentary build, using archival-style visuals and on-screen chapters.',
    categories: ['films', 'documentaries'],
    image: '/images/projects/ncc-event-2021.jpg',
    imageAlt: 'A title card from the documentary film showing a portrait of Shri Amit Shah with his name and date of birth.',
    page: true,
    featured: true,
  },
  {
    slug: 'rural-voice',
    title: 'Rural Voice — complete event execution',
    client: 'Rural Voice',
    summary: 'Complete event execution for Rural Voice of India, including stage, backdrop, seating and event coordination.',
    detail:
      'Brothers Entertainment handled the complete event for Rural Voice of India. The assignment covered stage production, backdrop design, seating layout, stage decor and on-ground coordination for speakers and guests.',
    categories: ['events'],
    image: '/images/projects/rural-voice.jpg',
    imageAlt: 'A conference stage for Rural Voice of India with a backdrop banner, podium, seated speakers and traditional lamp.',
    page: true,
    featured: true,
  },
  {
    slug: 'iimcaa',
    title: 'IIMCAA — complete event and AV production',
    client: 'IIMCAA',
    summary: 'Complete event execution and audiovisual production for the IIMCAA Annual Alumni Meet.',
    detail:
      'The IIMCAA Annual Alumni Meet was delivered as a complete event and AV assignment. The work included stage design, screen content, audiovisual production and event execution for the alumni gathering.',
    categories: ['events', 'live-streaming'],
    image: '/images/projects/iimcaa.jpg',
    imageAlt: 'A group of alumni and guests on stage in front of a large event backdrop for the IIMCAA Annual Alumni Meet.',
    page: true,
    featured: true,
  },
  {
    slug: 'population-foundation-of-india',
    title: 'Population Foundation of India — live streaming',
    client: 'Population Foundation of India',
    summary: 'Multiple live streaming assignments produced for the Population Foundation of India.',
    detail:
      'Brothers Entertainment delivered multiple live streaming assignments for the Population Foundation of India, using a multi-camera setup to stream programme sessions to online audiences.',
    categories: ['live-streaming'],
    page: false,
  },
  {
    slug: 'save-the-soil',
    title: 'Save the Soil — a film for IFFCO',
    client: 'IFFCO',
    summary: 'A film produced for IFFCO on the theme of soil conservation.',
    detail:
      'The Save the Soil film was produced for IFFCO to communicate the importance of soil health and conservation to farming communities and other audiences.',
    categories: ['films'],
  },
  {
    slug: 'nepal-earthquake',
    title: 'Nepal Earthquake — film production',
    client: 'Documentary assignment',
    summary: 'A film produced around the Nepal Earthquake, telling the story of the disaster and its aftermath.',
    detail:
      'The Nepal Earthquake film was produced as a documentary-style project covering the impact of the earthquake and the response around it.',
    categories: ['films', 'documentaries'],
  },
  {
    slug: 'dhauladhar-festival',
    title: 'Dhauladhar Festival — complete event execution',
    client: 'Dhauladhar Festival',
    summary: 'Complete event execution for the Dhauladhar Festival, including planning, stage production and on-ground coordination.',
    detail:
      'Brothers Entertainment delivered the complete event for the Dhauladhar Festival, covering event planning, stage and venue production, and execution across festival activities.',
    categories: ['events'],
  },
  {
    slug: 'iffco-corporate-film',
    title: 'IFFCO Corporate Film',
    client: 'IFFCO',
    summary: 'A corporate film produced for IFFCO, presenting the cooperative and its work.',
    detail:
      'The IFFCO corporate film presents the organisation, its cooperative structure and its work with farmers. The film was produced from concept through filming and post-production.',
    categories: ['films', 'corporate-films'],
  },
  {
    slug: 'nano-urea',
    title: 'Nano Urea — film for IFFCO',
    client: 'IFFCO',
    summary: 'A film produced for IFFCO on Nano Urea, explaining the product and its use in agriculture.',
    detail:
      'The Nano Urea film was produced for IFFCO to introduce Nano Urea to farmers and stakeholders, explaining the product in simple visual language.',
    categories: ['films', 'corporate-films'],
  },
  {
    slug: 'nano-fertilizer',
    title: 'Nano Fertilizer — 3D animation film',
    client: 'IFFCO',
    summary: 'A 3D animation film explaining nano fertilizer technology and its application.',
    detail:
      'This project used 3D animation to explain nano fertilizer at a molecular and technical level, making the product story clear for a broad farming audience.',
    categories: ['animation', 'films'],
    featured: true,
  },
  {
    slug: 'ica-global-summit-2024',
    title: 'ICA Global Summit 2024 — film for International Cooperative Alliance',
    client: 'International Cooperative Alliance',
    summary: 'A film produced for the ICA Global Summit 2024, held by the International Cooperative Alliance.',
    detail:
      'The film was produced for the International Cooperative Alliance for its Global Summit 2024, presenting the cooperative movement and the summit’s themes.',
    categories: ['films', 'corporate-films'],
  },
  {
    slug: 'hilton-hotel',
    title: 'Hilton Hotel — event stall design and fabrication',
    client: 'Hilton Hotel',
    summary: 'Designing and fabrication of event stalls for Hilton Hotel.',
    detail:
      'Brothers Entertainment designed and fabricated event stalls for Hilton Hotel, taking the work from concept design to on-site installation.',
    categories: ['events'],
  },
  {
    slug: 'iimcaa-live-streaming',
    title: 'IIMCAA — multiple live streaming assignments',
    client: 'IIMCAA',
    summary: 'Multiple live streaming assignments for IIMCAA events and sessions.',
    detail:
      'Along with event execution, Brothers Entertainment handled multiple live streaming assignments for IIMCAA, streaming sessions and stage programmes to online audiences.',
    categories: ['live-streaming'],
  },
  {
    slug: 'iffco-live-streaming',
    title: 'IFFCO — multiple live streaming assignments',
    client: 'IFFCO',
    summary: 'Multiple live streaming assignments produced for IFFCO events and programmes.',
    detail:
      'Brothers Entertainment delivered multiple live streaming assignments for IFFCO, covering events and programmes streamed to remote audiences.',
    categories: ['live-streaming'],
  },
  {
    slug: 'ministry-of-cooperation-live-streaming',
    title: 'Ministry of Cooperation, Government of India — live streaming',
    client: 'Ministry of Cooperation, Government of India',
    summary: 'Multiple live streaming assignments for programmes of the Ministry of Cooperation, Government of India.',
    detail:
      'Brothers Entertainment provided multiple live streaming assignments for programmes of the Ministry of Cooperation, Government of India. The work covered multi-camera capture and live streaming of official sessions.',
    categories: ['live-streaming'],
  },
  {
    slug: 'pacs-digitization',
    title: 'Digitization of PACS — digital marketing',
    client: 'Government of India initiative',
    summary: 'Digital marketing for the digitization of PACS (Primary Agricultural Credit Societies) by the Government of India.',
    detail:
      'Brothers Entertainment handled digital marketing for the digitization of PACS, a Government of India initiative. The assignment combined campaign communication with digital promotion of the programme.',
    categories: ['digital-marketing'],
    featured: true,
  },
  {
    slug: 'naught-gabru',
    title: 'Naught Gabru — product shoot with model',
    client: 'Product campaign shoot',
    summary: 'A product shoot with a model for the Naught Gabru range, photographed in a lifestyle setting.',
    detail:
      'The Naught Gabru product shoot was produced with a model in a lifestyle bathroom setting. The frame shows the product range on the counter with the model and the camera film in the foreground, in one of the original photographs from the company profile.',
    categories: ['photography'],
    image: '/images/projects/naught-gabru.jpg',
    imageAlt: 'A model at a bathroom counter during the Naught Gabru product shoot, with product bottles and the camera film crew in frame.',
    page: true,
  },
];

export function projectsByCategory(cat: ProjectCategory | 'all'): Project[] {
  return cat === 'all' ? projects : projects.filter((p) => p.categories.includes(cat));
}

export function categoryLabel(slug: ProjectCategory): string {
  return portfolioCategories.find((c) => c.slug === slug)?.label ?? slug;
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function projectHref(p: Project): string {
  return p.page ? `/portfolio/work/${p.slug}/` : `/portfolio/#project-${p.slug}`;
}
