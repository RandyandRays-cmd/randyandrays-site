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
  // Confirmed by Randy: he and Ray Proctor started the business in 2003.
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
  'Pergola or shade', 'Specialty stone', 'Cleaning or sealing', 'Repairs',
  'Commercial or contractor project', 'Not sure yet',
];

export const BEST_TIMES = ['Any time', 'Morning (8 to 11am)', 'Midday (11am to 1pm)', 'Afternoon (1 to 4:30pm)'];

// `photo` is a file in web/static/images (for example "driveway-orange-park.jpg").
// Until a real photo is added, the page shows a paver pattern instead.
export const SERVICES = [
  {
    id: 'driveways', name: 'Paver driveways', type: 'Paver driveway', pattern: 'p-herring', photo: 'curved-paver-driveway-ponte-vedra.jpg', alt: 'Curved concrete paver driveway leading to a three-car garage in Ponte Vedra, FL',
    caption: 'Paver driveway', where: 'Orange Park',
    short: 'New installs, replacements, extensions and repairs in concrete pavers, brick or travertine.',
    intro: 'Your driveway carries the weight of your cars every day, through Florida rain and summer heat. A paver driveway lasts when proper preparation is done before installation, and that is where we put our time and effort. This is how we can give you a 5-year craftsmanship warranty on the installation.',
    points: [
      'New driveways, full replacements of cracked concrete, and extensions to widen what you have',
      'Concrete pavers, brick, clay or travertine, in the pattern and border you choose',
      'Base dug out and compacted in layers so the surface stays flat',
    ],
  },
  {
    id: 'pool-decks', name: 'Pool decks', type: 'Pool deck', pattern: 'p-trav', photo: 'travertine-pool-deck.jpg', alt: 'Travertine pool deck in a French pattern at the edge of a pool', wide: true,
    caption: 'Travertine pool deck', where: 'Ponte Vedra',
    short: 'Slip-resistant, heat-tolerant decks, new or remodelled. Travertine stays cool in full sun.',
    intro: 'A pool deck has to be comfortable under bare feet, grip when it is wet and shed water away from the pool and the house. We build new decks and remodel tired ones.',
    points: [
      'Travertine and light-colored pavers that stay cooler in direct sun',
      'Slip-resistant surfaces and coping around the pool edge',
      'Remodeling over an existing deck',
      'New pool deck installation for new construction as well',
      'Drainage planned so water runs away from the house',
    ],
  },
  {
    id: 'patios', name: 'Patios', type: 'Patio', pattern: 'p-bond', photo: 'large-format-tile-patio-brick-border.jpg', alt: 'Raised large-format tile patio with a used-brick border and lounge chairs',
    caption: 'Large-format tile patio with brick border', where: 'Jacksonville',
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
    id: 'outdoor-kitchens', name: 'Outdoor kitchens and fire pits', type: 'Outdoor kitchen or fire pit', pattern: 'p-basket', photo: 'outdoor-kitchen-grill-side-burner.jpg', alt: 'Outdoor kitchen with a built-in grill and side burner, stone veneer and granite countertop',
    caption: 'Outdoor kitchen with built-in grill', where: 'Nocatee',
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
    id: 'walls', name: 'Retaining and sitting walls', type: 'Wall', pattern: 'p-bond', photo: 'fire-pit-circular-sitting-wall-middleburg.jpg', alt: 'Round fire pit inside a circular block sitting wall with capped columns in Middleburg, FL',
    caption: 'Fire pit with sitting wall', where: 'Fleming Island',
    short: 'Decorative and retaining walls that hold grade and give guests a seat.',
    intro: 'A wall can hold back a slope, frame a patio or give a dozen guests somewhere to sit. We build both retaining walls and decorative sitting walls. Sitting walls make a great addition to your patio.',
    points: [
      'Retaining walls that hold grade and manage water behind them',
      'Sitting walls around patios and fire pits',
      'Columns, steps and borders to match',
      'Stone and block chosen to suit the house',
    ],
  },
  {
    id: 'cleaning-sealing', name: 'Cleaning, sealing and repairs', type: 'Cleaning or sealing', pattern: 'p-herring', photo: 'paver-sealing-in-progress.jpg', alt: 'Paver driveway being sealed, with the sealed section darker and richer than the unsealed section', small: true,
    caption: 'Sealing in progress', where: 'Lake Asbury, Clay County',
    short: 'Pressure washing, efflorescence removal, sealing, re-leveling and joint sand.',
    intro: 'Pavers that have gone dull, hazy or uneven can usually be brought back. We clean, repair and seal existing work, including work we did not install. Sealing your pavers extends their life, and a cleaning once or twice a year protects them for years to come.',
    points: [
      'Pressure washing and removal of the white haze called efflorescence',
      'Sealing in a wet-look or matte finish, with UV protection',
      'Fresh joint sand, stabilized so weeds and ants stay out',
      'Re-leveling sunken or lifted pavers',
    ],
  },
];

export const ALSO = 'Also on request: pergolas and shade structures, outdoor lighting, paver paths and walkways. Landscaping and irrigation through trusted partners.';

// Project photos. Add real photos by dropping the file in web/static/images
// and writing its name in `photo`.
export const GALLERY = [
  { cat: 'Driveways', svc: 'driveways', pattern: 'p-herring', photo: 'paver-driveway-three-car-garage-ponte-vedra.jpg', alt: 'Wide concrete paver driveway in front of a three-car garage in Ponte Vedra, FL', caption: 'Paver driveway' },
  { cat: 'Driveways', svc: 'driveways', pattern: 'p-herring', photo: 'long-paver-driveway-palencia.jpg', alt: 'Long curving paver driveway beside a brick two-story home in Palencia, St. Johns, FL', caption: 'Paver driveway' },
  { cat: 'Driveways', svc: 'driveways', pattern: 'p-herring', photo: 'paver-driveway-ranch-home-st-augustine.jpg', alt: 'Light concrete paver driveway with a soldier course border at a single-story home in St. Augustine, FL', caption: 'Paver driveway' },
  { cat: 'Driveways', svc: 'driveways', pattern: 'p-herring', photo: 'paver-driveway-parking-pad-jacksonville.jpg', alt: 'Paver driveway and parking pad next to a wood deck in Jacksonville, FL', caption: 'Paver driveway and parking pad' },
  { cat: 'Driveways', svc: 'driveways', pattern: 'p-herring', photo: 'paver-driveway-new-install-jacksonville.jpg', alt: "Newly installed paver driveway with a Randy & Ray's job sign in Jacksonville, FL", caption: 'Paver driveway' },
  { cat: 'Driveways', svc: 'driveways', pattern: 'p-marble', photo: 'custom-compass-inlay-paver-driveway.jpg', alt: 'Custom compass star inlay set into a red paver driveway', caption: 'Custom inlay in a driveway' },
  { cat: 'Patios', svc: 'patios', pattern: 'p-porc', photo: 'large-format-tile-patio-oceanfront-home.jpg', alt: 'Large-format tile patio with a brick border along the back of a two-story home', caption: 'Large-format tile patio' },
  { cat: 'Patios', svc: 'patios', pattern: 'p-porc', photo: 'large-format-porcelain-patio-raised-brick-edge.jpg', alt: 'Raised large-format porcelain patio with a brick edge beside a two-story home', caption: 'Large-format porcelain patio' },
  { cat: 'Patios', svc: 'patios', pattern: 'p-bond', photo: 'paver-patio-sitting-wall-jacksonville.jpg', alt: 'Curved paver patio with a sitting wall along a fenced backyard in Jacksonville, FL', caption: 'Paver patio with sitting wall' },
  { cat: 'Patios', svc: 'patios', pattern: 'p-bond', photo: 'clay-paver-covered-patio-palencia.jpg', alt: 'Red clay pavers in a herringbone pattern on a covered patio in Palencia, St. Johns, FL', caption: 'Clay paver patio' },
  { cat: 'Outdoor kitchens', svc: 'outdoor-kitchens', pattern: 'p-basket', photo: 'outdoor-kitchen-built-in-grill-stone-veneer.jpg', alt: 'Outdoor kitchen island with a built-in grill, split-face stone veneer and granite top', caption: 'Outdoor kitchen with stone veneer' },
  { cat: 'Outdoor kitchens', svc: 'outdoor-kitchens', pattern: 'p-basket', photo: 'outdoor-kitchen-sink-grill.jpg', alt: 'Outdoor kitchen with a sink, granite countertops and a built-in grill on a paver floor', caption: 'Outdoor kitchen with sink and grill' },
  { cat: 'Fire pits', svc: 'outdoor-kitchens', pattern: 'p-bond', photo: 'brick-fire-pit-travertine-patio-waterfront.jpg', alt: 'Square brick fire pit on a travertine patio overlooking the water', caption: 'Brick fire pit on a travertine patio' },
  { cat: 'Fire pits', svc: 'outdoor-kitchens', pattern: 'p-bond', photo: 'brick-fire-pit-firebrick-lining.jpg', alt: 'Square brick fire pit with a firebrick lining set in a travertine patio', caption: 'Brick fire pit with firebrick lining' },
  { cat: 'Fire pits', svc: 'outdoor-kitchens', pattern: 'p-bond', photo: 'paver-patio-fire-pit-pergola.jpg', alt: 'Raised paver patio with a fire pit, curved sitting wall and pergola', caption: 'Fire pit, sitting wall and pergola' },
  { cat: 'Fire pits', svc: 'outdoor-kitchens', pattern: 'p-bond', photo: 'paver-patio-fire-pit-lake-fernandina-beach.jpg', alt: 'Paver patio with a round fire pit and seat wall facing a lake in Fernandina Beach, FL', caption: 'Paver patio and fire pit' },
  { cat: 'Fire pits', svc: 'outdoor-kitchens', pattern: 'p-bond', photo: 'paver-patio-fire-pit-lighting-nassau-county.jpg', alt: 'Large paver patio with a fire pit, seat walls and outdoor lighting in Nassau County, FL', caption: 'Fire pit patio with lighting' },
  { cat: 'Patios', svc: 'patios', pattern: 'p-bond', photo: 'paver-patio-covered-porch-st-johns.jpg', alt: 'Paver patio extending from a covered back porch in St. Johns, FL', caption: 'Paver patio' },
  { cat: 'Patios', svc: 'patios', pattern: 'p-bond', photo: 'clay-paver-patio-waterfront.jpg', alt: 'Clay paver patio beside a waterfront railing', caption: 'Paver patio' },
  { cat: 'Fire pits', svc: 'outdoor-kitchens', pattern: 'p-porc', photo: 'large-format-paver-fire-pit.jpg', alt: 'Large-format pavers set in gravel leading to a round fire pit', caption: 'Large-format pavers and fire pit' },
  { cat: 'Travertine and marble', svc: 'patios', pattern: 'p-trav', photo: 'travertine-lanai-paver-driveway.jpg', alt: 'Travertine lanai beside a paver driveway with a trench drain', caption: 'Travertine lanai with paver drive' },
  { cat: 'Travertine and marble', svc: 'patios', pattern: 'p-trav', photo: 'travertine-steps-porch.jpg', alt: 'Travertine steps and front porch above a paver walkway', caption: 'Travertine steps and porch' },
  { cat: 'Travertine and marble', svc: '', pattern: 'p-trav', photo: 'travertine-pavilion-floor.jpg', alt: 'Travertine floor and step under a stucco pavilion', caption: 'Travertine pavilion floor' },
  { cat: 'Travertine and marble', svc: '', pattern: 'p-trav', photo: 'travertine-closeup.jpg', alt: 'Close-up of tumbled travertine pavers showing natural veining', caption: 'Travertine close-up' },
  { cat: 'Travertine and marble', svc: '', pattern: 'p-trav', photo: 'travertine-lanai-floor.jpg', alt: 'Travertine lanai floor in a French pattern', caption: 'Travertine lanai floor' },
  { cat: 'Travertine and marble', svc: '', pattern: 'p-marble', photo: 'blue-marble-patio.jpg', alt: 'Blue marble paver patio in a French pattern', caption: 'Blue marble patio' },
  { cat: 'Travertine and marble', svc: '', pattern: 'p-marble', photo: 'blue-marble-patio-closeup.jpg', alt: 'Close-up of blue marble pavers showing gray and white veining', caption: 'Blue marble close-up' },
  { cat: 'Travertine and marble', svc: '', pattern: 'p-marble', photo: 'blue-marble-patio-stepping-stones.jpg', alt: 'Blue marble stepping stones leading to a marble patio', caption: 'Blue marble patio and stepping stones' },
  { cat: 'Pool decks', svc: '', pattern: 'p-trav', photo: 'travertine-pool-deck.jpg', alt: 'Travertine pool deck in a French pattern at the edge of a pool', caption: 'Travertine pool deck' },
  { cat: 'Walls', svc: 'walls', pattern: 'p-bond', photo: 'sitting-wall-columns-jacksonville.jpg', alt: 'Block sitting wall with columns at the edge of a paver patio in Jacksonville, FL', caption: 'Sitting wall with columns' },
  { cat: 'Walls', svc: 'walls', pattern: 'p-bond', photo: 'raised-patio-decorative-walls-lake-asbury.jpg', alt: 'Raised paver patio with decorative block walls and columns in Lake Asbury, Clay County, FL', caption: 'Patio with decorative walls' },
  { cat: 'Walkways and entries', svc: 'patios', pattern: 'p-herring', photo: 'paver-garden-path-jacksonville.jpg', alt: 'Curving paver path through a planted garden with a birdbath in Jacksonville, FL', caption: 'Paver path' },
  { cat: 'Walkways and entries', svc: 'patios', pattern: 'p-herring', photo: 'herringbone-paver-walkway-lake-asbury.jpg', alt: 'Herringbone brick paver walkway through a front garden in Lake Asbury, Clay County, FL', caption: 'Herringbone walkway' },
  { cat: 'Walkways and entries', svc: 'patios', pattern: 'p-herring', photo: 'herringbone-walkway-brick-columns-lake-asbury.jpg', alt: 'Herringbone paver walkway between brick columns to the front door in Lake Asbury, Clay County, FL', caption: 'Herringbone walkway and columns' },
  { cat: 'Walkways and entries', svc: 'driveways', pattern: 'p-basket', photo: 'paver-entry-circle-jacksonville.jpg', alt: 'Paver walkway and circle at the front entry of a home in Jacksonville, FL', caption: 'Paver entry circle' },
  { cat: 'Commercial', svc: '', pattern: 'p-herring', photo: 'commercial-paver-walkway-arbor-st-johns.jpg', alt: 'Commercial paver walkway under a white arbor in St. Johns, FL', caption: 'Commercial paver walkway' },
  { cat: 'Commercial', svc: '', pattern: 'p-herring', photo: 'commercial-paver-walkway-st-johns.jpg', alt: 'Commercial paver walkway under a white arched arbor in St. Johns, FL', caption: 'Commercial paver walkway' },
  { cat: 'Commercial', svc: '', pattern: 'p-herring', photo: 'commercial-paver-plaza-st-johns.jpg', alt: 'Octagonal commercial paver plaza joining concrete walks in St. Johns, FL', caption: 'Commercial paver plaza' },
  { cat: 'Cleaning and sealing', svc: '', pattern: 'p-herring', photo: 'paver-sealing-in-progress.jpg', alt: 'Paver driveway being sealed, with the sealed section darker and richer than the unsealed section', caption: 'Sealing in progress' },
  { cat: 'Before and after', svc: 'patios', pattern: 'p-bond', photo: 'backyard-renovation-before-after.jpg', alt: 'Aerial before and after of a complete backyard renovation: lawn and stepping stones replaced with a stone patio, steps, path and pergola', caption: 'Complete backyard renovation, before and after' },
  { cat: 'Before and after', svc: 'patios', pattern: 'p-bond', photo: 'paver-patio-before-after-clay-county.jpg', alt: 'Backyard patio before and after: bare sand replaced with pavers in Clay County, FL', caption: 'Patio, before and after' },
  { cat: 'Before and after', svc: 'patios', pattern: 'p-bond', photo: 'paver-patio-before-after-2-st-augustine.jpg', alt: 'Patio before and after: stepping stones replaced with a paver patio in St. Augustine, FL', caption: 'Patio, before and after' },
];

// Randy's YouTube Shorts. `id` is the part after youtube.com/shorts/.
// They show in a "Watch the work" section on the Projects page, and on the
// service page named in `svc`. `wide: true` for a landscape video.
// `feature: true` shows it large, right under the top of that service page.
export const VIDEOS = [
  { id: 'ZnGJ6q3amP4', title: 'Driveway renovation by Randy & Ray\'s', svc: 'driveways', wide: true, feature: true },
  { id: 'mRWsvPnzn6o', title: 'Huge transformation of a driveway and deck', svc: 'driveways', wide: true },
  { id: 'eoLTZ1e9M5g', title: 'Secret Garden', svc: '', wide: true },
  { id: 'gBvlBe9xADA', title: 'Oceanfront hardscape', svc: '', wide: true },
  { id: 'P_TjHwO681Q', title: 'Travertine installation walk-through', svc: '' },
];

export const MATERIALS = [
  { pattern: 'p-trav', photo: 'travertine-lanai-floor.jpg', alt: 'Travertine lanai floor in a French pattern', name: 'Travertine', text: 'Natural stone that stays cool in direct sun. Pool decks, patios, drives.' },
  { pattern: 'p-marble', photo: 'blue-marble-patio-closeup.jpg', alt: 'Close-up of blue marble pavers showing gray and white veining', name: 'Natural marble', text: 'Every slab unique. Patios, walkways and entries.' },
  { pattern: 'p-herring', photo: 'concrete-pavers-herringbone-border.jpg', alt: 'Concrete pavers in herringbone with a contrasting border', name: 'Concrete pavers', text: 'The most popular choice. Endless colors and patterns.' },
  { pattern: 'p-bond', photo: 'clay-pavers-herringbone.jpg', alt: 'Traditional 4x8 clay pavers in a herringbone pattern', name: 'Brick and clay', text: 'Classic color that deepens with age.' },
  { pattern: 'p-porc', photo: 'large-format-tile-patio-brick-border.jpg', alt: 'Large-format porcelain tile patio with a brick border', name: 'Large-format porcelain', text: 'Resists stains, fading and humidity. Clean modern look.' },
  { pattern: 'p-basket', photo: '', name: 'Sealing', text: 'Wet-look or matte, with joint sand stabilization and UV protection.' },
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
    a: 'Travertine and light-colored pavers stay cooler under bare feet in full sun. Whatever you choose, the deck needs a slip-resistant surface and drainage that carries water away from the pool and the house.',
  },
  {
    q: 'Why do pavers sink, and how do you stop it?',
    a: 'Pavers sink when the base under them was not dug deep enough or compacted properly, or when water washes it out. We dig out the base, compact it in layers and plan the drainage before a single paver goes down.',
  },
  {
    q: 'Can you fix or clean pavers someone else installed?',
    a: 'Yes. We pressure wash, remove the white haze called efflorescence, re-level sunken or lifted pavers, add fresh stabilized joint sand and seal.',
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
