export interface ClientEntry {
  name: string;
  /** Wording that describes the documented relationship, without implying endorsement or affiliation. */
  relationship: string;
  work: string;
  categories: string[];
}

export const clients: ClientEntry[] = [
  {
    name: 'International Cooperative Alliance',
    relationship: 'Film production for the Alliance',
    work: '“What If” — a film for the International Cooperative Alliance. A film on “ICA Global Summit 2024” for the International Cooperative Alliance.',
    categories: ['Film', 'Summit film'],
  },
  {
    name: 'IFFCO',
    relationship: 'Film, animation and live streaming assignments',
    work: 'IFFCO Golden Jubilee film; IFFCO Corporate Film; “Nano Urea” film; Save the Soil film; 3D animation film on Nano Fertilizer; multiple live streaming assignments.',
    categories: ['Film', 'Animation', 'Live streaming'],
  },
  {
    name: 'Save the Children Foundation',
    relationship: 'Campaign film production',
    work: '“Let’s Get Gudiya into School” — a social campaign film on the story of Gudiya, a seven-year-old child.',
    categories: ['Film', 'Social campaign'],
  },
  {
    name: 'Namaste India',
    relationship: 'Campaign film production',
    work: 'Namaste India Independence Day campaign film, featuring a product pack in a patriotic theme.',
    categories: ['Film', 'Campaign'],
  },
  {
    name: 'IIMCAA',
    relationship: 'Event execution, AV production and live streaming',
    work: 'Complete event and AV production for the IIMCAA Annual Alumni Meet, and multiple live streaming assignments.',
    categories: ['Event', 'Live streaming'],
  },
  {
    name: 'Rural Voice',
    relationship: 'Complete event execution',
    work: 'Complete event execution for Rural Voice of India, including stage, backdrop and event coordination.',
    categories: ['Event'],
  },
  {
    name: 'Population Foundation of India',
    relationship: 'Live streaming assignments',
    work: 'Multiple live streaming assignments for the Population Foundation of India.',
    categories: ['Live streaming'],
  },
  {
    name: 'NCC Event 2021',
    relationship: 'Documentary film production',
    work: 'A documentary film for NCC Event 2021 on the life of Shri Amit Shah.',
    categories: ['Film', 'Documentary'],
  },
  {
    name: 'Hilton Hotel',
    relationship: 'Event stall design and fabrication',
    work: 'Designing and fabrication of event stalls for Hilton Hotel.',
    categories: ['Event', 'Fabrication'],
  },
  {
    name: 'Ministry of Cooperation, Government of India',
    relationship: 'Live streaming assignments',
    work: 'Multiple live streaming assignments for programmes of the Ministry of Cooperation, Government of India.',
    categories: ['Live streaming'],
  },
  {
    name: 'Government of India — Digitization of PACS',
    relationship: 'Digital marketing assignment',
    work: 'Digital marketing for the digitization of PACS (Primary Agricultural Credit Societies) by the Government of India.',
    categories: ['Digital marketing'],
  },
  {
    name: 'Dhauladhar Festival',
    relationship: 'Complete event execution',
    work: 'Complete event execution for the Dhauladhar Festival.',
    categories: ['Event'],
  },
];

export const clientNote =
  'The organisations below appear in documented work from the Brothers Entertainment company profile. Each entry describes the specific assignment only. Listing an organisation does not imply an endorsement, partnership or official affiliation.';
