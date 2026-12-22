import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../app.mjs';
import { memoryStore } from '../store.mjs';
import { pitchReason } from '../pitch.mjs';

const PITCHES = [
  "Hi, I came across your website and noticed you're not ranking on Google. We offer SEO services for contractors.",
  'We help hardscape contractors get more qualified leads every month. Do you have time for a quick call?',
  'Can we send you 10 exclusive paver leads this week?',
  'I found several errors on your website. I can redesign your website for $499.',
  'Get approved for a business line of credit up to $250,000 in 24 hours.',
  'We provide construction estimating and takeoff services for contractors.',
  'Our virtual assistants can answer your calls. Interested in a free trial?',
  'Grow your business with our digital marketing agency https://example.com',
  'We are a leading manufacturer of porcelain pavers in China with competitive prices.',
  "Hello, are you taking on more jobs? We run Facebook ads for hardscapers and only charge per booked estimate.",
  "I was looking at your site and had an idea to get you to the first page of Google. Can I send a quick video?",
  "Hi Randy, do you need funding for equipment? Same day approval.",
  "We build apps and websites for small businesses, reply for pricing",
  "I can help you get more 5 star reviews on Google",
  "Would you be interested in selling your business?",
  "We noticed your Google Business Profile is not optimized. SEO can fix that",
  "Our AI receptionist answers calls 24/7 for contractors like you",
  "We offer commercial cleaning for your office",
  "Our team specializes in helping contractors dominate local search. Can we chat?",
  "Do you want to show up at the top of Google when people search pavers?",
  "We sell uniforms and branded shirts for your crew, bulk discounts available",
  "I am a web designer and would love to update your site",
  "Need workers? We supply laborers for contractors in Florida",
  "You qualify for a $100k business loan, reply YES",
  "I can build you a new website for $300",
  "We have homeowners in your area requesting paver quotes. Want us to send them over?",
  "Lower your workers comp insurance rates today, free quote",
  "CRM software for contractors, book a demo",
  "Would you like to be listed on our contractor directory?",
  "We are offering discounted paver sealer to contractors, wholesale pricing",
  "I noticed your business is missing from Apple Maps, we can fix that today",
  "We offer drone video for contractors at $199",
  "Hi, we help paver companies book 15 extra jobs a month guaranteed",
  "Claim your free website audit https://x.co",
  "We specialize in SEO for hardscape companies",
  "Get $50k working capital this week",
  "Boost your sales with text message marketing",
  "We can place you on the first page of Google guaranteed",
];
const CUSTOMERS = [
  'Replace our cracked concrete driveway with pavers, maybe widen it by a few feet',
  'I came across your website and love the pool deck photos. Need about 600 sq ft around my pool.',
  'We are a general contractor in St. Johns looking for a paver subcontractor for a clubhouse. Bids due Friday.',
  'I own an SEO company in Mandarin and want a patio at the office.',
  'My marketing company needs a new walkway at our building.',
  'We are a restaurant and want an outdoor patio so we can seat more customers.',
  'The path that leads to our back yard is sinking. Can you give me a free consultation?',
  'Here is a photo of what I like https://example.com/patio.jpg',
  'We offer vacation rentals and need the pool deck redone. Please schedule a quick call.',
  'I need a quote. A business owner on our street recommended you.',
  'HOA with 40 homes. Entrance pavers need repair and sealing.',
  "Do you offer financing? I need a new driveway.",
  "Looking for someone to clean and seal pavers around the pool, builder left problems.",
  "We provide property management for 12 communities and have one with broken walkway pavers",
  "Commercial plaza, 4,000 sq ft of pavers. Send your COI and we can add you to the bid list.",
  "We are a general contractor and work with small businesses. Interested in having you bid our next project.",
  "I looked at your website and business reviews on google. want a fire pit",
  "I need my patio extended. I saw your google ads.",
  "We have more new projects and could get you more jobs, need a reliable hardscape sub",
  "Water leads into the garage from the patio",
  "Your website has a problem with the phone link. Anyway I want a paver patio.",
  "Our company is a distributor in Westside, need a paved loading area",
  "GC here. Can give you several jobs this spring, looking for a paver sub",
  "New home build in Nocatee, driveway and lanai. www.zillow.com/x",
  "Opt out of concrete, want travertine. No obligation right?",
  "Are you taking on new projects? I need 800 sq ft of pavers at my house in Orange Park.",
  "We build custom homes in Ponte Vedra and need a paver sub for three driveways.",
  "Do you do work for businesses? We have a dental office with a cracked sidewalk.",
  "I am selling my house and need the driveway fixed fast",
  "Do you offer funding or payment plans",
  "We are taking bids for contractors to do a courtyard, 3000 sq ft",
  "Church courtyard. We have funding approved for pavers and a wall.",
  "Our builder does websites too lol but not pavers. Patio 20x20",
  "Can you send me your reviews? Thinking about travertine",
  "We need funding for our HOA first but want an estimate for the entrance",
  "I run a cleaning company and need paver sealing done for a customer",
  "Just bought the business next door and want the front redone with pavers",
  "Property manager for several companies, need pricing for walkway repairs",
  "Your google reviews are great! Want a fire pit and seating wall",
  "We do pools and want to partner with a paver company for decks",
  "Pre approved for a home loan to do the backyard. Pavers and pergola.",
  "Saw your website, would love to talk about travertine",
  "I can send pictures. Do you want them by text?",
  "Do you want to come look Tuesday? We can be home after 4",
  "Interested in your company doing a retaining wall",
  "My insurance will cover the damage to the walkway",
  "How many paver jobs have you done in Fleming Island? I can pay cash",
  "Interested in pavers",
  "We can meet anytime. 2 car driveway",
  "I could use some help with drainage and a small wall",
  "Would you like photos of the area? Pool cage 30x15",
  "We have clients in Nocatee needing pool decks, we are a pool builder. Can we get your pricing?",
  "Is your company insured? I can provide the HOA form",
  "Landscape architect here. We have clients who want pavers and I would like your company on our list",
  "Heard your crew is great. I can wait until spring for the patio",
  "We have homeowners in your area requesting a paver patio, we are a GC, want to sub it to you",
  "Your company was recommended for your business ethics. I want to redo steps",
  "Can you help us get a permit too? Small paver walkway",
  "I can get you the measurements tonight. 24x12",
  "We help run a church and the front steps are failing",
  "I can send you pictures of the pavers that sank",
  "We sell homes and one listing needs the driveway fixed before closing",
  "Superintendent on a retail job off Beach Blvd. Need a price for 6,000 sq ft pavers",
  "For your crew there is parking on the street. Pavers need releveling",
  "I can send you plans. Two story townhomes, 14 units, paver driveways",
  "Interested in travertine, saw your website and your google page",
  "Can you do marketing photos of my job after? ha. Pool deck please",
  "I need this done for my company, we have an office on Philips Hwy, walkway trip hazard",
  '',
];

test('sales pitches are spotted', () => {
  for (const d of PITCHES) assert.ok(pitchReason({ description: d, service: 'Not sure yet' }), d);
});
test('real customers are not', () => {
  for (const d of CUSTOMERS) assert.equal(pitchReason({ description: d, service: 'Commercial or contractor project' }), null, d);
});

async function run(fn, change = (s) => s) {
  const store = change(memoryStore()), sent = [];
  let t = 1_000_000;
  const app = createApp({ store, adminEmails: ['randy@example.com'], clock: () => (t += 700_000), sendAlert: async (l) => { sent.push(l.name); }, verifyToken: async () => ({ email: 'randy@example.com' }) });
  const server = await new Promise((ok) => { const s = app.listen(0, () => ok(s)); });
  const call = async (path, method, body) => (await fetch(`http://localhost:${server.address().port}${path}`, { method, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer x' }, body: JSON.stringify(body) })).json();
  try { await fn({ store, sent, quote: (b) => call('/api/quote', 'POST', b), patch: (id, b) => call(`/api/admin/leads/${id}`, 'PATCH', b) }); } finally { server.close(); }
}

test('a pitch is saved, set aside and sends no email', () => run(async ({ store, sent, quote }) => {
  assert.deepEqual(await quote({ firstName: 'Sam', phone: '9045550100', description: PITCHES[0] }), { ok: true });
  const [lead] = await store.listLeads();
  assert.equal(lead.stage, 'pitch');
  assert.equal(lead.description, PITCHES[0]);
  assert.match((await store.getLead(lead.id)).activity[0].text, /sales pitch: .*SEO/);
  assert.deepEqual(sent, []);
}));

test('a sender Randy marks is set aside next time, until he moves them back', () => run(async ({ store, sent, quote, patch }) => {
  const stages = async () => (await store.listLeads()).map((l) => l.stage).sort();
  await quote({ firstName: 'Sam', phone: '(904) 555-0100' });
  const [{ id }] = await store.listLeads();
  await patch(id, { stage: 'pitch' });
  await quote({ firstName: 'Samuel', phone: '+1 904 555 0100' });
  assert.deepEqual(await stages(), ['pitch', 'pitch']);
  await quote({ firstName: 'Dana', phone: '9045550142' });
  await patch(id, { stage: 'new' });
  await quote({ firstName: 'Sam', phone: '9045550100' });
  assert.deepEqual(await stages(), ['new', 'new', 'new', 'pitch']);
  assert.deepEqual(sent, ['Sam', 'Dana', 'Sam']);
}));

test('a request the filter set aside does not block that sender', () => run(async ({ sent, quote }) => {
  await quote({ firstName: 'Sam', phone: '9045550100', description: PITCHES[0] });
  await quote({ firstName: 'Sam', phone: '9045550100', description: CUSTOMERS[0] });
  assert.deepEqual(sent, ['Sam']);
}));

test('if the check breaks, the request goes through as a normal lead', () => run(async ({ store, sent, quote }) => {
  await quote({ firstName: 'Dana', phone: '9045550142', description: PITCHES[0] });
  assert.equal((await store.listLeads())[0].stage, 'new');
  assert.deepEqual(sent, ['Dana']);
}, (s) => ({ ...s, listBlocked: async () => { throw new Error('down'); } })));
