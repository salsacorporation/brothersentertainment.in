import type { WorkflowStep } from './services/types';

export interface ProcessTrack {
  slug: string;
  title: string;
  intro: string;
  steps: WorkflowStep[];
}

export const generalProcess: WorkflowStep[] = [
  { title: 'Understand the Brief', text: 'We discuss the purpose, audience, message, timeline and budget of your project, and review any reference material you share.' },
  { title: 'Research & Concept Development', text: 'We study the subject and the audience and develop the creative concept, script or campaign idea.' },
  { title: 'Planning & Pre-production', text: 'We prepare the schedule, locations, cast, crew, stage design, fabrication drawings, equipment and budget.' },
  { title: 'Production & Execution', text: 'We film on location or set, run the event, build the campaign or produce the shoot, with a clear schedule on the ground.' },
  { title: 'Editing & Refinement', text: 'We edit, colour grade, mix sound, retouch, animate or refine the output and share it with you for feedback.' },
  { title: 'Delivery & Review', text: 'We apply the agreed revisions and deliver the final files in the formats you need, then close the project with a review.' },
];

export const processTracks: ProcessTrack[] = [
  {
    slug: 'film-production',
    title: 'Film Production',
    intro: 'Film projects run from brief to final master. The exact stages depend on whether the film is live action, documentary, animated or a mix.',
    steps: [
      { title: 'Brief & research', text: 'Purpose, audience, message and references are captured; the subject is researched.' },
      { title: 'Script & storyboard', text: 'The idea becomes a script, treatment and storyboard with a shot plan.' },
      { title: 'Pre-production', text: 'Locations, cast, crew, schedule, equipment and permissions are arranged.' },
      { title: 'Shoot', text: 'Filming takes place on set or on location as per the shot plan.' },
      { title: 'Post-production', text: 'Edit, colour correction, sound post-production, graphics and animation.' },
      { title: 'Delivery', text: 'Client review, agreed revisions, final master and cut-downs.' },
    ],
  },
  {
    slug: 'event-management',
    title: 'Event Management',
    intro: 'Events are planned backwards from the event date, with fabrication and technical setup finishing before the first guest arrives.',
    steps: [
      { title: 'Requirement & concept', text: 'Occasion, audience, venue, dates and budget shape the event concept.' },
      { title: 'Design', text: 'Stage, backdrop, stalls, decor, signage and visual identity are designed.' },
      { title: 'Planning', text: 'Vendors, fabrication, AV, programme flow and cue sheet are fixed.' },
      { title: 'Fabrication & setup', text: 'Stage and stalls are fabricated and installed at the venue.' },
      { title: 'Event day', text: 'The programme runs with on-ground coordination, AV operation and live streaming.' },
      { title: 'Wrap-up', text: 'Dismantling, event photography, event film and final review.' },
    ],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    intro: 'Digital campaigns run in cycles: plan, produce, publish, review and refine.',
    steps: [
      { title: 'Objective & audience', text: 'Campaign goal, target audience and channels are agreed.' },
      { title: 'Campaign plan', text: 'Messaging, creative direction and content calendar are prepared.' },
      { title: 'Content production', text: 'Films, photographs, graphics and copy are produced.' },
      { title: 'Publishing', text: 'Content goes live on the agreed platforms on schedule.' },
      { title: 'Monitoring', text: 'Engagement and campaign performance are tracked.' },
      { title: 'Review & refine', text: 'Results are reviewed against the plan and the next cycle is adjusted.' },
    ],
  },
  {
    slug: 'product-photography',
    title: 'Product Photography & Videography',
    intro: 'Product shoots are planned around the features that need to be seen and the channels the images will be used in.',
    steps: [
      { title: 'Product brief', text: 'Key features, intended use and references are captured.' },
      { title: 'Shot plan', text: 'Backgrounds, props, model, angles and shot list are agreed.' },
      { title: 'Shoot', text: 'The product is photographed or filmed under controlled lighting.' },
      { title: 'Selection & retouching', text: 'Frames are selected, retouched and colour corrected.' },
      { title: 'Post-production', text: 'Video edit, graphics, sound and cut-downs where in scope.' },
      { title: 'Delivery', text: 'Images and videos are supplied in web, print and social formats.' },
    ],
  },
  {
    slug: 'animation',
    title: 'Animation',
    intro: 'Animation projects are approved at the storyboard and animatic stage, before the detailed work begins.',
    steps: [
      { title: 'Script & storyboard', text: 'The message is simplified into scenes and visuals.' },
      { title: 'Style development', text: 'Visual style, characters, colours and 3D look are set.' },
      { title: 'Animatic', text: 'A timed animatic with a guide voice-over is shared for approval.' },
      { title: 'Animation', text: '2D animation, or 3D modelling, lighting and rendering, is produced.' },
      { title: 'Finishing', text: 'Sound, music, voice-over, titles and colour are added.' },
      { title: 'Delivery', text: 'Final film and platform versions are delivered.' },
    ],
  },
  {
    slug: 'live-streaming',
    title: 'Live Streaming',
    intro: 'A live stream is planned and tested before the event, with a backup recording running throughout.',
    steps: [
      { title: 'Requirement & site check', text: 'Programme, platform, venue, internet and power are checked.' },
      { title: 'Technical plan', text: 'Cameras, audio feed, graphics, encoding and backup recording are planned.' },
      { title: 'Setup & test', text: 'Equipment is installed and a test stream is run.' },
      { title: 'Live production', text: 'Cameras are switched, audio is managed and the programme is streamed.' },
      { title: 'Recording', text: 'A clean backup recording is captured throughout.' },
      { title: 'Delivery', text: 'The recording and any highlights are delivered after the event.' },
    ],
  },
];
