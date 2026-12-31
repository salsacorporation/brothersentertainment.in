import type { FaqItem } from './services/types';

export interface FaqGroup {
  title: string;
  items: FaqItem[];
}

export const faqGroups: FaqGroup[] = [
  {
    title: 'General',
    items: [
      {
        q: 'What services does Brothers Entertainment provide?',
        a: 'Brothers Entertainment offers four primary services: film production, event management, branding and marketing, and product launches and promotions. These cover advertising, corporate and documentary films, animation, event design and fabrication, live streaming, branding, web and e-commerce development, digital marketing, product photography and product launch events. Each primary service has a full page on this website with more detail.',
      },
      {
        q: 'Where is Brothers Entertainment based?',
        a: 'The corporate office is in Gurugram, Haryana, at 1009, 10th Floor, Tower B, Unitech Cyber Park. The registered office is at LGF, S. No. 21 & 22, Udayan Plaza, Eldeco Udayan, Raebareli Road, Lucknow-16. Projects are delivered at client locations across India.',
      },
      {
        q: 'How much experience does the team have?',
        a: 'Brothers Entertainment is a production and event management company with more than ten years of expertise. This experience spans films, events, branding and promotional production.',
      },
      {
        q: 'Do you work with government and public sector organisations?',
        a: 'Yes. Brothers Entertainment has produced films, live streams and digital marketing for public programmes. Work for government bodies is delivered as a vendor assignment and does not imply any official affiliation or endorsement.',
      },
    ],
  },
  {
    title: 'Film production',
    items: [
      {
        q: 'How does a production project begin?',
        a: 'A project begins with a discussion of your requirement: the purpose of the film, the audience, the message, the expected timeline and the budget range. From this discussion the team prepares a concept, an approach and an estimate for your approval.',
      },
      {
        q: 'Do you produce corporate films?',
        a: 'Yes. Corporate films are a core service, covering organisation profiles, milestones, summits and internal communication films. IFFCO Corporate Film, IFFCO Golden Jubilee and the ICA Global Summit 2024 film are examples of this work.',
      },
      {
        q: 'Do you produce documentary films?',
        a: 'Yes. Documentary projects include “Let’s Get Gudiya into School” for Save the Children Foundation, the NCC Event 2021 film on the life of Shri Amit Shah and the Nepal Earthquake film.',
      },
      {
        q: 'Do you produce animated films?',
        a: 'Yes. The team produces 2D animation, 3D animation and stop-motion, including product and technical explainer films. Nano Fertilizer is a 3D animation film produced for IFFCO.',
      },
      {
        q: 'Can a film combine live action and animation?',
        a: 'Yes. Live action, 2D animation, 3D animation and stop-motion can be combined in one film when the story calls for it.',
      },
      {
        q: 'Do you use existing brand assets and footage in a film?',
        a: 'Yes, where the quality is suitable. Existing footage, photographs, logos and brand guidelines can be integrated into the film.',
      },
    ],
  },
  {
    title: 'Event management',
    items: [
      {
        q: 'Can you manage both production and events?',
        a: 'Yes. Film production and event management sit in the same team. An event can include stage design, fabrication, AV production, live streaming, event photography and an event film, all delivered together.',
      },
      {
        q: 'What types of events do you manage?',
        a: 'Corporate events, conferences, summits, festivals, product launches, alumni meets, award ceremonies and exhibitions. Rural Voice, IIMCAA, Dhauladhar Festival and the Hilton Hotel event stalls are examples of event projects.',
      },
      {
        q: 'Do you design and fabricate stages and exhibition stalls?',
        a: 'Yes. Stage, backdrop and exhibition stall design and fabrication are part of the event management service, from design drawing to on-site installation.',
      },
      {
        q: 'How does event planning start?',
        a: 'Event planning starts with the occasion, the audience, the venue, the date and the budget. The team then prepares the event concept, stage design, programme flow and production plan for approval.',
      },
    ],
  },
  {
    title: 'Live streaming',
    items: [
      {
        q: 'Do you provide live streaming?',
        a: 'Yes. Brothers Entertainment provides multi-camera live streaming for conferences, summits, institutional programmes and corporate events. Live streaming work includes multiple assignments for the Population Foundation of India, IIMCAA, IFFCO and the Ministry of Cooperation, Government of India.',
      },
      {
        q: 'What are the requirements for a live stream?',
        a: 'A live stream needs a stable internet connection with adequate upload speed, a power supply, space for cameras and a control setup, and access to the venue audio. The team checks these during planning and runs a test stream before the event.',
      },
      {
        q: 'Do you give us a recording of the live stream?',
        a: 'Yes. A clean recording is captured as a backup, and the edited recording or highlights can be delivered after the event.',
      },
    ],
  },
  {
    title: 'Animation',
    items: [
      {
        q: 'Which animation styles are available?',
        a: '2D animation and motion graphics, 3D animation and stop-motion. The style is chosen to suit the message and the audience.',
      },
      {
        q: 'Can animation explain a technical or scientific product?',
        a: 'Yes. Animation is often the clearest way to explain technology, ingredients or processes that a camera cannot show, as in the Nano Fertilizer 3D animation film for IFFCO.',
      },
      {
        q: 'Will we approve the animation before it is finished?',
        a: 'Yes. A storyboard and a timed animatic with a guide voice-over are shared for approval before final animation and rendering.',
      },
    ],
  },
  {
    title: 'Photography',
    items: [
      {
        q: 'Do you do product shoots?',
        a: 'Yes. Product photography, product videography and model shoots are part of the product launches and promotions service. Naught Gabru is an example of a product shoot with a model.',
      },
      {
        q: 'Can one shoot provide both photographs and video?',
        a: 'Yes. A product or model shoot can be planned to capture photographs and video in the same production, which keeps the visual style consistent.',
      },
      {
        q: 'What do you need from us for a product shoot?',
        a: 'The products and packaging to be photographed, the key features you want highlighted, and the intended use of the images. The team will prepare the shot list and a schedule from this brief.',
      },
    ],
  },
  {
    title: 'Branding and marketing',
    items: [
      {
        q: 'Do you build websites and online stores?',
        a: 'Yes. Website development and e-commerce development are offered as services. These corporate portfolio pages do not process online payments or orders.',
      },
      {
        q: 'Can you run digital marketing for a public programme?',
        a: 'Yes. Brothers Entertainment handled digital marketing for the digitization of PACS, a Government of India initiative. Campaigns are planned around the programme’s objectives and audience.',
      },
      {
        q: 'Do you promise specific marketing results?',
        a: 'No. Digital marketing outcomes depend on the audience, the offer, the channels and the budget. The team plans, produces and manages campaigns, but does not guarantee specific results.',
      },
    ],
  },
  {
    title: 'Project planning',
    items: [
      {
        q: 'How are project requirements assessed?',
        a: 'The team reviews your brief or requirement document, asks any questions needed to understand the scope, and prepares an approach with the activities, timeline and estimate. Larger projects may need a short discovery discussion before the proposal.',
      },
      {
        q: 'How are project estimates prepared?',
        a: 'Estimates are prepared from the scope: the number of shoot days, locations, cast, equipment, travel, animation footage, event setup, fabrication or digital production involved. Each estimate is specific to the project, and fixed prices are not published on this website.',
      },
      {
        q: 'How many revisions are included?',
        a: 'Revision rounds are defined in the proposal or agreement for each project. The number depends on the scope and the deliverables agreed.',
      },
      {
        q: 'What delivery formats do you provide?',
        a: 'Films are usually delivered in HD or 4K in the aspect ratios agreed, with social media cut-downs where included. Photographs are supplied in print and web resolution. Specific formats are confirmed in the project scope.',
      },
      {
        q: 'How long does a project take?',
        a: 'Timelines depend on the scope. A single-day product shoot is far quicker than a multi-location film or a full event production. The schedule is agreed in the proposal before work begins.',
      },
      {
        q: 'Can you work with our existing creative team or agency?',
        a: 'Yes. Brothers Entertainment can work as a production partner alongside an in-house team or an advertising agency.',
      },
    ],
  },
  {
    title: 'Contact and enquiries',
    items: [
      {
        q: 'How can I share a project brief?',
        a: 'Use the project brief composer on the Contact Us page. Fill in your name, contact details and project requirement, then prepare an email to info@brothersentertainment.in. The composer needs JavaScript; without it, you can email or call us directly. You can also call +91 98385 56646.',
      },
      {
        q: 'What are your office locations?',
        a: 'The corporate office is in Gurugram, Haryana, and the registered office is in Lucknow, Uttar Pradesh. Full addresses, with direct map links, are on the Contact Us page.',
      },
      {
        q: 'How can I contact Brothers Entertainment?',
        a: 'Call +91 98385 56646 or email info@brothersentertainment.in. For detailed enquiries, the Contact Us page helps you prepare and send your project brief by email.',
      },
    ],
  },
];

export const homepageFaqs: FaqItem[] = [
  faqGroups[0].items[0],
  faqGroups[1].items[0],
  faqGroups[2].items[0],
  faqGroups[3].items[0],
  faqGroups[4].items[0],
  faqGroups[1].items[1],
  faqGroups[7].items[0],
  faqGroups[8].items[0],
];
