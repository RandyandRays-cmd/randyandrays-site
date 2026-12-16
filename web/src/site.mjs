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
    id: 'driveways', name: 'Paver driveways', type: 'Paver driveway', pattern: 'p-herring', photo: 'driveway-1.jpg',
    caption: 'Paver driveway', where: 'Orange Park',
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
    id: 'patios', name: 'Patios', type: 'Patio', pattern: 'p-bond', photo: 'patio-sitting-wall.jpg',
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
    id: 'outdoor-kitchens', name: 'Outdoor kitchens and fire pits', type: 'Outdoor kitchen or fire pit', pattern: 'p-basket', photo: 'patio-fire-pit-pergola.jpg',
    caption: 'Fire pit, sitting wall and pergola', where: 'Nocatee',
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
    id: 'walls', name: 'Retaining and sitting walls', type: 'Wall', pattern: 'p-bond', photo: 'wall-fire-pit.jpg',
    caption: 'Fire pit with sitting wall', where: 'Fleming Island',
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
  { cat: 'Driveways', svc: 'driveways', pattern: 'p-herring', photo: 'driveway-2.jpg', caption: 'Paver driveway' },
  { cat: 'Driveways', svc: 'driveways', pattern: 'p-herring', photo: 'driveway-3.jpg', caption: 'Paver driveway' },
  { cat: 'Driveways', svc: 'driveways', pattern: 'p-herring', photo: 'driveway-4.jpg', caption: 'Paver driveway' },
  { cat: 'Driveways', svc: 'driveways', pattern: 'p-herring', photo: 'driveway-5.jpg', caption: 'Paver driveway and parking pad' },
  { cat: 'Driveways', svc: 'driveways', pattern: 'p-herring', photo: 'driveway-6.jpg', caption: 'Paver driveway' },
  { cat: 'Patios', svc: 'patios', pattern: 'p-bond', photo: 'patio-clay-1.jpg', caption: 'Clay paver patio' },
  { cat: 'Patios', svc: 'outdoor-kitchens', pattern: 'p-bond', photo: 'patio-fire-pit-1.jpg', caption: 'Paver patio and fire pit' },
  { cat: 'Patios', svc: 'outdoor-kitchens', pattern: 'p-bond', photo: 'patio-fire-pit-2.jpg', caption: 'Fire pit patio with lighting' },
  { cat: 'Patios', svc: 'patios', pattern: 'p-bond', photo: 'patio-simple.jpg', caption: 'Paver patio' },
  { cat: 'Patios', svc: 'patios', pattern: 'p-bond', photo: 'patio-waterfront.jpg', caption: 'Paver patio' },
  { cat: 'Patios', svc: 'outdoor-kitchens', pattern: 'p-porc', photo: 'patio-large-format.jpg', caption: 'Large-format pavers and fire pit' },
  { cat: 'Travertine', svc: 'patios', pattern: 'p-trav', photo: 'travertine-lanai.jpg', caption: 'Travertine lanai with paver drive' },
  { cat: 'Travertine', svc: 'patios', pattern: 'p-trav', photo: 'travertine-steps.jpg', caption: 'Travertine steps and porch' },
  { cat: 'Travertine', svc: '', pattern: 'p-trav', photo: 'travertine-pavilion.jpg', caption: 'Travertine pavilion floor' },
  { cat: 'Travertine', svc: '', pattern: 'p-trav', photo: 'travertine-floor.jpg', caption: 'Travertine lanai floor' },
  { cat: 'Walls', svc: 'walls', pattern: 'p-bond', photo: 'wall-columns.jpg', caption: 'Sitting wall with columns' },
  { cat: 'Walls', svc: 'walls', pattern: 'p-bond', photo: 'wall-patio.jpg', caption: 'Patio with decorative walls' },
  { cat: 'Walkways and entries', svc: 'patios', pattern: 'p-herring', photo: 'walkway-path.jpg', caption: 'Paver path' },
  { cat: 'Walkways and entries', svc: 'patios', pattern: 'p-herring', photo: 'walkway-herringbone-1.jpg', caption: 'Herringbone walkway' },
  { cat: 'Walkways and entries', svc: 'patios', pattern: 'p-herring', photo: 'walkway-herringbone-2.jpg', caption: 'Herringbone walkway and columns' },
  { cat: 'Walkways and entries', svc: 'driveways', pattern: 'p-basket', photo: 'entry-circle.jpg', caption: 'Paver entry circle' },
  { cat: 'Walkways and entries', svc: 'patios', pattern: 'p-marble', photo: 'inlay-compass.jpg', caption: 'Compass inlay' },
  { cat: 'Commercial', svc: '', pattern: 'p-herring', photo: 'commercial-1.jpg', caption: 'Commercial paver walkway' },
  { cat: 'Commercial', svc: '', pattern: 'p-herring', photo: 'commercial-2.jpg', caption: 'Commercial paver walkway' },
  { cat: 'Commercial', svc: '', pattern: 'p-herring', photo: 'commercial-3.jpg', caption: 'Commercial paver plaza' },
  { cat: 'Before and after', svc: 'patios', pattern: 'p-bond', photo: 'before-after-1.jpg', caption: 'Patio, before and after' },
  { cat: 'Before and after', svc: 'patios', pattern: 'p-bond', photo: 'before-after-2.jpg', caption: 'Patio, before and after' },
];

export const MATERIALS = [
  { pattern: 'p-herring', photo: 'material-concrete.jpg', name: 'Concrete pavers', text: 'The most popular choice. Endless colours and patterns.' },
  { pattern: 'p-bond', photo: 'material-clay.jpg', name: 'Brick and clay', text: 'Classic colour that deepens with age.' },
  { pattern: 'p-trav', photo: 'travertine-floor.jpg', name: 'Travertine', text: 'Natural stone that stays cool in direct sun. Pool decks, patios, drives.' },
  { pattern: 'p-marble', photo: '', name: 'Natural marble', text: 'Every slab unique. Patios, walkways and entries.' },
  { pattern: 'p-porc', photo: '', name: 'Large-format porcelain', text: 'Resists stains, fading and humidity. Clean modern look.' },
  { pattern: 'p-basket', photo: '', name: 'Sealing', text: 'Wet-look or matte, with joint sand stabilisation and UV protection.' },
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
