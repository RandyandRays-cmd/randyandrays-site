// Every fact about the business lives in this one file.
// Change it here and it changes on every page.

export const BIZ = {
  name: "Randy & Ray's",
  legalName: "Randy & Ray's LLC",
  tagline: 'Hardscapes · Northeast Florida',
  phone: '(904) 874-5800',
  phoneHref: 'tel:+19048745800',
  email: 'randy@randyandrays.com',
  hours: 'Mon to Fri, 7:30am to 4:30pm',
  url: 'https://randyandrays.com',
  // Randy to confirm: the old homepage says 2003, the About story implies 2005.
  since: '2003',
  // Randy to add his licence number. Leave empty to show "Licensed & insured" only.
  licence: '',
  warranty: 'Up to a 5-year craftsmanship warranty',
  owner: 'Randy Metzger',
  // Randy & Ray's LLC was formed in 2006 (Randy, Dec 2026). He has worked in the trade since 2003.
  founded: '2006',
  city: 'Jacksonville',
  region: 'FL',
  // Public profiles (Google Business Profile, Facebook, Nextdoor...). AI assistants use
  // these to confirm the business is real. Leave empty until Randy gives the links.
  profiles: [],
};

export const AREAS = [
  'Jacksonville', 'St. Augustine', 'Ponte Vedra', 'Nocatee', 'Fleming Island', 'St. Johns',
  'Orange Park', 'Middleburg', 'Clay County', 'Nassau County', 'Fernandina Beach',
];

// The choices on step 1 of the free estimate form.
export const PROJECT_TYPES = [
  'Paver driveway', 'Pool deck', 'Patio', 'Outdoor kitchen or fire pit', 'Wall',
  'Pergola or shade', 'Specialty stone', 'Cleaning or sealing', 'Repairs', 'Not sure yet',
];

export const BEST_TIMES = ['Any time', 'Morning (8 to 11am)', 'Midday (11am to 1pm)', 'Afternoon (1 to 4:30pm)'];

// `photo` is a file in web/static/images (for example "driveway-orange-park.jpg").
// Until a real photo is added, the page shows a paver pattern instead.
export const SERVICES = [
  {
    id: 'driveways', name: 'Paver driveways', type: 'Paver driveway', pattern: 'p-herring', photo: '',
    caption: 'Circular paver driveway', where: 'Orange Park',
    short: 'New installs, replacements, extensions and repairs in concrete pavers, brick or travertine.',
    intro: 'A paver driveway takes turning tyres, Florida rain and summer heat every day. It lasts when the base under it is dug, compacted and drained properly, and that is where we spend our time.',
    points: [
      'New driveways, full replacements of cracked concrete, and extensions to widen what you have',
      'Concrete pavers, brick, clay or travertine, in the pattern and border you choose',
      'Base dug out and compacted in layers so the surface stays flat',
      'Repairs and re-levelling for sunken or shifted pavers',
    ],
  },
  {
    id: 'pool-decks', name: 'Pool decks', type: 'Pool deck', pattern: 'p-trav', photo: '',
    caption: 'Travertine pool deck', where: 'Ponte Vedra',
    short: 'Slip-resistant, heat-tolerant decks, new or remodelled. Travertine stays cool in full sun.',
    intro: 'A pool deck has to be comfortable under bare feet, grip when it is wet and shed water away from the pool and the house. We build new decks and remodel tired ones.',
    points: [
      'Travertine and light-coloured pavers that stay cooler in direct sun',
      'Slip-resistant surfaces and coping around the pool edge',
      'Remodels over or in place of an old deck',
      'Drainage planned so water runs away from the house',
    ],
  },
  {
    id: 'patios', name: 'Patios', type: 'Patio', pattern: 'p-bond', photo: '',
    caption: 'Paver patio with sitting wall', where: 'Jacksonville',
    short: 'From a simple backyard patio to a multi-zone entertaining space with lighting and walkways.',
    intro: 'A patio can be a small place for two chairs or a full outdoor room. We lay it out with you on site so it fits the yard, the shade and the way you use the space.',
    points: [
      'Simple backyard patios through to multi-zone entertaining spaces',
      'Paver paths and walkways that tie the yard together',
      'Sitting walls, fire pits and lighting built in',
      'Concrete pavers, brick, clay, travertine, marble or porcelain',
    ],
  },
  {
    id: 'outdoor-kitchens', name: 'Outdoor kitchens and fire pits', type: 'Outdoor kitchen or fire pit', pattern: 'p-basket', photo: '',
    caption: 'Outdoor kitchen and fire pit', where: 'Nocatee',
    short: 'Built-in grills, countertops, fire pits and fireplaces.',
    intro: 'Cooking and sitting outside is most of the year here. We build the kitchen, the fire feature and the paving around them as one project, so everything lines up.',
    points: [
      'Built-in grills and countertops',
      'Fire pits and outdoor fireplaces',
      'Added to a patio you already have, or built with a new one',
      'Pergolas and shade structures on request',
    ],
  },
  {
    id: 'walls', name: 'Retaining and sitting walls', type: 'Wall', pattern: 'p-bond', photo: '',
    caption: 'Seat wall around a fire pit', where: 'Fleming Island',
    short: 'Decorative and retaining walls that hold grade and give guests a seat.',
    intro: 'A wall can hold back a slope, frame a patio or give a dozen guests somewhere to sit. We build both retaining walls and decorative sitting walls.',
    points: [
      'Retaining walls that hold grade and manage water behind them',
      'Sitting walls around patios and fire pits',
      'Columns, steps and borders to match',
      'Stone and block chosen to suit the house',
    ],
  },
  {
    id: 'cleaning-sealing', name: 'Cleaning, sealing and repairs', type: 'Cleaning or sealing', pattern: 'p-herring', photo: '',
    caption: 'Re-sealed herringbone drive', where: 'Lake Asbury, Clay County',
    short: 'Pressure washing, efflorescence removal, sealing, re-levelling and joint sand. No job too small.',
    intro: 'Pavers that have gone dull, hazy or uneven can usually be brought back. We clean, repair and seal existing work, including work we did not install. No job is too small.',
    points: [
      'Pressure washing and removal of the white haze called efflorescence',
      'Sealing in a wet-look or matte finish, with UV protection',
      'Fresh joint sand, stabilised so weeds and ants stay out',
      'Re-levelling sunken or lifted pavers',
    ],
  },
];

export const ALSO = 'Also on request: pergolas and shade structures, outdoor lighting, paver paths and walkways. Landscaping and irrigation through trusted partners.';

// Project photos. Add real photos by dropping the file in web/static/images
// and writing its name in `photo`.
export const GALLERY = [
  { cat: 'Driveways', pattern: 'p-herring', photo: '', caption: 'Circular paver driveway', where: 'Orange Park' },
  { cat: 'Driveways', pattern: 'p-herring', photo: '', caption: 'Herringbone driveway', where: 'Lake Asbury, Clay County' },
  { cat: 'Patios', pattern: 'p-bond', photo: '', caption: 'Clay paver patio', where: 'Palencia, St. Johns' },
  { cat: 'Pool decks', pattern: 'p-trav', photo: '', caption: 'Travertine pool deck', where: 'Sea Pines, St. Augustine' },
  { cat: 'Patios', pattern: 'p-bond', photo: '', caption: 'Patio and sitting wall', where: 'Low Country, Jacksonville' },
  { cat: 'Specialty', pattern: 'p-marble', photo: '', caption: 'Blue marble entry', where: 'Fernandina Beach' },
  { cat: 'Pool decks', pattern: 'p-porc', photo: '', caption: 'Porcelain pool surround', where: 'Ivory River, Jacksonville' },
  { cat: 'Driveways', pattern: 'p-basket', photo: '', caption: 'Driveway extension', where: 'Fleming Island' },
  { cat: 'Patios', pattern: 'p-basket', photo: '', caption: 'Fire pit patio', where: 'Nocatee' },
];

export const MATERIALS = [
  { pattern: 'p-herring', photo: '', name: 'Concrete pavers', text: 'The most popular choice. Endless colours and patterns.' },
  { pattern: 'p-bond', photo: '', name: 'Brick and clay', text: 'Classic colour that deepens with age.' },
  { pattern: 'p-trav', photo: '', name: 'Travertine', text: 'Natural stone that stays cool in direct sun. Pool decks, patios, drives.' },
  { pattern: 'p-marble', photo: '', name: 'Natural marble', text: 'Every slab unique. Patios, walkways and entries.' },
  { pattern: 'p-porc', photo: '', name: 'Large-format porcelain', text: 'Resists stains, fading and humidity. Clean modern look.' },
  { pattern: 'p-basket', photo: '', name: 'Sealing', text: 'Wet-look or matte, with joint sand stabilisation and UV protection.' },
];

// Questions customers ask. Shown on /faq, in the FAQ schema and in /llms.txt,
// so search engines and AI assistants can quote the answers directly.
// Plain answers only: no prices, no promised dates.
export const FAQS = [
  {
    q: "What does Randy & Ray's do?",
    a: `We are a hardscape contractor in Jacksonville and Northeast Florida. We install paver driveways, pool decks, patios, outdoor kitchens, fire pits and retaining and sitting walls, and we clean, seal and repair existing pavers.`,
  },
  {
    q: 'What areas do you serve?',
    a: `${AREAS.slice(0, -1).join(', ')} and ${AREAS[AREAS.length - 1]}. If you are nearby and not on the list, call and ask.`,
  },
  {
    q: 'Are estimates free?',
    a: 'Yes. Randy comes out, measures, checks the soil and drainage, and gives you a written quote with materials, layout and price. There is no charge and no obligation.',
  },
  {
    q: 'How much does a paver driveway or patio cost?',
    a: 'It depends on the size, the material, how much digging and base work the site needs, and access for equipment. We do not quote prices over the phone. Randy prices each job after the free site visit, line by line.',
  },
  {
    q: 'How quickly will I hear back?',
    a: `Within one business day. Office hours are ${BIZ.hours}. You can call ${BIZ.phone} or send a request on the free estimate page.`,
  },
  {
    q: 'Do you offer a warranty?',
    a: `Yes. Most new installations come with ${BIZ.warranty.toLowerCase()}. Ask Randy at the site visit what it covers for your project.`,
  },
  {
    q: 'Are you licensed and insured?',
    a: 'Yes. Randy & Ray\'s is licensed and insured.',
  },
  {
    q: 'What materials do you install?',
    a: 'Concrete pavers, brick and clay pavers, travertine, natural marble and large-format porcelain. We also seal pavers in a wet-look or matte finish.',
  },
  {
    q: 'What is the best material for a pool deck in Florida?',
    a: 'Travertine and light-coloured pavers stay cooler under bare feet in full sun. Whatever you choose, the deck needs a slip-resistant surface and drainage that carries water away from the pool and the house.',
  },
  {
    q: 'Why do pavers sink, and how do you stop it?',
    a: 'Pavers sink when the base under them was not dug deep enough or compacted properly, or when water washes it out. We dig out the base, compact it in layers and plan the drainage before a single paver goes down.',
  },
  {
    q: 'Can you fix or clean pavers someone else installed?',
    a: 'Yes. We pressure wash, remove the white haze called efflorescence, re-level sunken or lifted pavers, add fresh stabilised joint sand and seal. No job is too small.',
  },
  {
    q: 'Do you work with general contractors?',
    a: 'Yes. We take on the hardscape part of residential and commercial jobs and run it ourselves, with a clean site, so the superintendent can focus on the rest of the project. Call Randy to talk about an upcoming job.',
  },
];

// Real customer reviews go here, for example:
// { text: 'What they said', who: 'First name, town', project: 'Patio' }
// The reviews block stays hidden until there is at least one.
export const REVIEWS = [];

// Old WordPress addresses and where they go on the new site.
export const REDIRECTS = [
  ['/driveways', '/services/driveways'],
  ['/patios', '/services/patios'],
  ['/gallery', '/projects'],
  ['/specialty-materials', '/materials'],
  ['/about-us', '/about'],
  ['/contact-quote-request', '/free-estimate'],
  ['/contact', '/free-estimate'],
];
