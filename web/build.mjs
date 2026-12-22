// Builds the public website into web/dist. No dependencies: run `node web/build.mjs`.
import { mkdirSync, writeFileSync, readFileSync, rmSync, cpSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BIZ, AREAS, PROJECT_TYPES, BEST_TIMES, SERVICES, ALSO, GALLERY, MATERIALS, REVIEWS, VIDEOS, FAQS } from './src/site.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, 'dist');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const patterns = readFileSync(join(here, 'src/patterns.svg.inc'), 'utf8');

const NAV = [['/', 'Home'], ['/services', 'Services'], ['/projects', 'Projects'], ['/materials', 'Materials'], ['/about', 'About'], ['/faq', 'FAQ']];

// Captions show the project type only, no location.
// `alt` describes the photo for Google and screen readers; it is not shown on the page.
// With no photo, a stone pattern shows instead; `label` puts words over it.
function photo({ pattern, photo: file, caption, alt: altText, label, labelNote }, cls = '') {
  const alt = altText || caption || '';
  const inner = file
    ? `<img src="/images/${esc(file)}" alt="${esc(alt)}" loading="lazy">`
    : `<svg class="tex" preserveAspectRatio="none" aria-hidden="true"><rect width="100%" height="100%" fill="url(#${pattern})"/><rect width="100%" height="100%" fill="url(#g-sky)"/></svg>${label ? `<span class="photo-label"><b>${esc(label)}</b>${labelNote ? `<small>${esc(labelNote)}</small>` : ''}</span>` : ''}`;
  if (!file && label) caption = '';
  const cap = caption ? `<figcaption>${esc(caption)}</figcaption>` : '';
  return `<figure class="photo ${cls}" style="margin:0">${inner}${cap}</figure>`;
}

const logo = `<a class="rr-logo" href="/" aria-label="${esc(BIZ.name)} home"><svg class="lm" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="6" fill="#1a1a18"/><rect x="5" y="5" width="11" height="5.5" rx="1" fill="#d4a851"/><rect x="18" y="5" width="11" height="5.5" rx="1" fill="#e4dccd"/><rect x="5" y="12.5" width="5" height="5.5" rx="1" fill="#e4dccd"/><rect x="12" y="12.5" width="11" height="5.5" rx="1" fill="#d4a851"/><rect x="25" y="12.5" width="4" height="5.5" rx="1" fill="#e4dccd"/><rect x="5" y="20" width="11" height="5.5" rx="1" fill="#e4dccd"/><rect x="18" y="20" width="11" height="5.5" rx="1" fill="#d4a851"/></svg><span class="lw"><b>${esc(BIZ.name)}</b><small>${esc(BIZ.tagline)}</small></span></a>`;

function header(path) {
  const on = (href) => (href === '/' ? path === '/' : path.startsWith(href)) ? ' class="on" aria-current="page"' : '';
  return `<a class="skip" href="#main">Skip to content</a>
<div class="rr-top"><span>${esc(BIZ.hours)} · Free estimates</span><span>Call <a href="${BIZ.phoneHref}">${esc(BIZ.phone)}</a></span></div>
<header class="rr-head">${logo}<nav class="rr-nav" aria-label="Site">${NAV.map(([h, l]) => `<a href="${h}"${on(h)}>${l}</a>`).join('')}</nav>
<a class="rr-cta" href="/free-estimate">Get a free estimate</a>
<button class="rr-burger" id="burger" aria-expanded="false" aria-controls="rrmenu">Menu</button></header>
<nav class="rr-menu" id="rrmenu" aria-label="Site, mobile">${NAV.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}<a href="/free-estimate" style="color:var(--rr-clay)">Get a free estimate</a></nav>`;
}

const band = `<div class="rr-band"><div><h3>Planning a driveway, patio or pool deck?</h3><p>Tell us about it. Randy replies within one business day.</p></div><div class="rr-btns"><a class="rr-cta" href="/free-estimate">Get a free estimate</a><a class="rr-ghost" href="${BIZ.phoneHref}">Call ${esc(BIZ.phone)}</a></div></div>`;

const footer = `<footer class="rr-foot"><div><b>${esc(BIZ.legalName)}</b>Jacksonville's hardscape contractor since ${esc(BIZ.since)}. Licensed &amp; insured${BIZ.licence ? ` · License #${esc(BIZ.licence)}` : ''}.<br>${esc(BIZ.warranty)}.</div>
<div><b>Contact</b><a href="${BIZ.phoneHref}">${esc(BIZ.phone)}</a><br><a href="mailto:${esc(BIZ.email)}">${esc(BIZ.email)}</a><br>${esc(BIZ.hours)}</div>
<div><b>Service areas</b>${AREAS.slice(0, 8).map(esc).join(' · ')}</div>
<div class="fine"><span>© ${new Date().getFullYear()} ${esc(BIZ.legalName)}</span><span>We don't accept vendor sales solicitations through our estimate request.</span></div></footer>`;

function page({ path, title, desc, body, schema, noindex }) {
  const canonical = BIZ.url + (path === '/' ? '/' : path);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(BIZ.name)}">
<meta property="og:url" content="${canonical}">
<meta name="theme-color" content="#1a0e2e">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800;900&family=Instrument+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css">
${[].concat(schema || []).map((x) => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body class="rr">
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${patterns}</svg>
${header(path)}
<main id="main">
${body}
</main>
${footer}
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}

const video = (v) => `<figure class="rr-vid${v.wide ? ' wide' : ''}" style="margin:0"><iframe src="https://www.youtube-nocookie.com/embed/${esc(v.id)}" title="${esc(v.title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><figcaption>${esc(v.title)}</figcaption></figure>`;
const svcCards = (list) => `<div class="rr-svc">${list.map((s) => `<a class="card" href="/services/${s.id}">${photo({ ...s, caption: '', where: '' })}<div class="b"><h3>${esc(s.name)}</h3><p>${esc(s.short)}</p><span class="more">See more →</span></div></a>`).join('')}</div>`;
const areaChips = `<div class="rr-areas">${AREAS.map((a) => `<span>${esc(a)}</span>`).join('')}</div>`;

// One description of the business, reused by every page's structured data,
// so Google and AI assistants see the same facts everywhere.
const BIZ_ID = `${BIZ.url}/#business`;
const SUMMARY = `Hardscape contractor in Jacksonville and Northeast Florida: paver driveways, pool decks, patios, outdoor kitchens, fire pits, retaining and sitting walls, and paver cleaning, sealing and repairs.`;
const business = {
  '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', '@id': BIZ_ID,
  name: BIZ.name, legalName: BIZ.legalName, alternateName: 'Randy and Rays', url: `${BIZ.url}/`,
  logo: `${BIZ.url}/assets/favicon.svg`, image: `${BIZ.url}/assets/favicon.svg`,
  telephone: '+1-904-874-5800', email: BIZ.email,
  description: SUMMARY,
  slogan: 'When quality counts.',
  foundingDate: BIZ.founded,
  founder: { '@type': 'Person', name: BIZ.owner },
  address: { '@type': 'PostalAddress', addressLocality: BIZ.city, addressRegion: BIZ.region, addressCountry: 'US' },
  areaServed: AREAS.map((a) => ({ '@type': 'Place', name: `${a}, Florida` })),
  knowsAbout: ['Paver installation', 'Hardscaping', 'Travertine', 'Paver sealing', 'Retaining walls', 'Pool decks', 'Outdoor kitchens'],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:30', closes: '16:30' }],
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Hardscape services',
    itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.short, url: `${BIZ.url}/services/${s.id}` } })),
  },
  ...(BIZ.profiles.length ? { sameAs: BIZ.profiles } : {}),
};
const provider = { '@type': 'HomeAndConstructionBusiness', '@id': BIZ_ID, name: BIZ.name, telephone: '+1-904-874-5800', url: `${BIZ.url}/` };
const faqSchema = (list) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
const faqList = (list) => `<div class="rr-faq">${list.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>`;

const pages = [];

// Parts shared by the full estimate form and the short one on the home page.
// site.js runs both, so the ids match. Only one of them can be on a page.
const formGuard = `<div class="hp" aria-hidden="true"><label for="q_company">Company website<input id="q_company" name="company" tabindex="-1" autocomplete="off"></label></div>
<input type="hidden" name="startedAt" id="q_started" value="">
<p class="rr-err" id="qerr" role="alert"></p>`;
const formDone = `<div class="rr-done" id="qdone" hidden tabindex="-1"><h3 id="qthanks">Thanks. Randy has your request.</h3><p id="qwhen">You'll get a call within one business day.</p><p class="rr-sm">Meanwhile, see some of our recent projects.</p><div class="rr-btns"><a class="rr-ghost" href="/projects">See projects</a></div></div>`;

// Short estimate form in the home page hero. Leads go to the same place as the full form.
const shortForm = `<form class="rr-form short" id="qform" method="post" action="/api/quote" novalidate>
<div id="qsteps">
<h2>Get a free estimate</h2>
<div class="row"><label for="q_first">First name<input id="q_first" name="firstName" maxlength="60" autocomplete="given-name" required></label><label for="q_phone">Phone<input id="q_phone" name="phone" type="tel" maxlength="30" inputmode="tel" autocomplete="tel" required></label></div>
<div class="row"><label for="q_type">Project<select id="q_type" name="service"><option value="">Choose one</option>${PROJECT_TYPES.map((t) => `<option>${esc(t)}</option>`).join('')}</select></label><label for="q_addr">Town<input id="q_addr" name="address" maxlength="200" autocomplete="address-level2"></label></div>
<label for="q_desc">What would you like done? (optional)<textarea id="q_desc" name="description" maxlength="2000" rows="2"></textarea></label>
${formGuard}
<div class="rr-btns"><button type="submit" class="rr-cta" id="qsend">Send my request</button><a class="rr-ghost" href="/projects">See our work</a></div>
<p class="rr-sm">Rather use email or add more detail? <a href="/free-estimate">Use the full form</a>.</p>
</div>
${formDone}
</form>`;

// Home
pages.push({
  path: '/', schema: [business, faqSchema(FAQS.slice(0, 6))],
  title: `${BIZ.name} | Paver driveways, pool decks and patios in Jacksonville, FL`,
  desc: `Hardscape contractor in Jacksonville and Northeast Florida since ${BIZ.since}. Paver driveways, pool decks, patios, outdoor kitchens and walls. Free estimates, reply within one business day.`,
  body: `<section class="rr-hero"><div class="say"><p class="rr-kick">Jacksonville &amp; Northeast Florida · since ${esc(BIZ.since)}</p><h1>Pavers and hardscapes, <span>built to last.</span></h1>
<p class="l">Driveways, pool decks, patios, outdoor kitchens and walls. Over 20 years of getting the base right, so it still looks right in 20 more.</p>
<div class="rr-badges"><span>Licensed &amp; insured</span><span>5-year craftsmanship warranty</span><span>Reply within 1 business day</span></div>
${shortForm}</div>
${photo(SERVICES[0], 'tall')}</section>
<div class="rr-strip"><div><b>20+</b><span>years in Northeast Florida</span></div><div><b>5-yr</b><span>craftsmanship warranty</span></div><div><b>${AREAS.length}</b><span>towns and counties served</span></div><div><b>1 day</b><span>reply to every request</span></div></div>
<section class="rr-sec"><p class="rr-kick">What we build</p><h2 class="sec">Hardscapes for the whole property</h2>${svcCards(SERVICES)}</section>
<section class="rr-sec" style="padding-top:0"><div class="rr-two">${REVIEWS.length
    ? `<div style="display:grid;gap:12px">${REVIEWS.slice(0, 3).map((r) => `<div class="rr-quote"><p>“${esc(r.text)}”</p><small>${esc(r.who)}${r.project ? ` · ${esc(r.project)}` : ''}</small></div>`).join('')}</div>`
    : photo(GALLERY.find((g) => g.photo === 'clay-paver-covered-patio-palencia.jpg') || GALLERY[0])}
<div><p class="rr-kick">Why homeowners call Randy</p><h2 class="sec">Grown on referrals, not advertising</h2><p style="color:var(--rr-muted);margin:10px 0 0">Randy is a veteran who arrived in Jacksonville in 2002 with a background in custom cabinetry and construction. He ran crews for a landscape design firm before starting his own company. Most new work still comes from past customers and the suppliers who know his work.</p><p style="margin:14px 0 0"><a href="/about">Read our story</a></p></div></div></section>
<section class="rr-sec" style="padding-top:0"><p class="rr-kick">How it works</p><h2 class="sec">From first call to finished patio</h2><div class="rr-steps"><div><b>Tell us the project</b><span>Online or by phone. Reply within a business day.</span></div><div><b>Free site visit</b><span>Randy measures and checks the soil and drainage.</span></div><div><b>Clear written quote</b><span>Materials, layout and price, line by line.</span></div><div><b>Built and warrantied</b><span>Up to 5 years on craftsmanship.</span></div></div></section>
<section class="rr-sec" style="padding-top:0"><p class="rr-kick">Where we work</p><h2 class="sec">Serving all of Northeast Florida</h2>${areaChips}</section>
<section class="rr-sec" style="padding-top:0"><p class="rr-kick">Common questions</p><h2 class="sec">Straight answers</h2>${faqList(FAQS.slice(0, 6))}<p style="margin:16px 0 0"><a href="/faq">All questions</a></p></section>${band}`,
});

// Services index
pages.push({
  path: '/services',
  title: `Hardscape services in Northeast Florida | ${BIZ.name}`,
  desc: 'New installs, remodels and repairs: paver driveways, pool decks, patios, outdoor kitchens, fire pits, walls, cleaning and sealing.',
  body: `<section class="rr-sec"><p class="rr-kick">Services</p><h1 class="pg">New installs, remodels and repairs</h1><p class="lead">Everything from a full paver driveway to re-leveling a few sunken pavers. Each service has its own page with details and a quote button.</p>${svcCards(SERVICES)}
<div class="rr-slot" style="margin-top:22px">${esc(ALSO)}</div></section>${band}`,
});

// One page per service
for (const s of SERVICES) {
  const related = GALLERY.filter((g) => g.svc === s.id).slice(0, 6);
  const featured = VIDEOS.filter((v) => v.svc === s.id && v.feature);
  const vids = VIDEOS.filter((v) => v.svc === s.id && !v.feature);
  pages.push({
    path: `/services/${s.id}`,
    title: `${s.name} in Jacksonville and Northeast Florida | ${BIZ.name}`,
    desc: s.short,
    schema: { '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.short, serviceType: s.name, url: `${BIZ.url}/services/${s.id}`, provider, areaServed: AREAS.map((a) => ({ '@type': 'Place', name: `${a}, Florida` })) },
    body: `<section class="rr-sec"><div class="rr-two"><div><p class="rr-kick"><a href="/services" style="color:inherit;text-decoration:none">Services</a></p><h1 class="pg">${esc(s.name)}</h1><p class="lead">${esc(s.intro)}</p>
<ul class="ticks">${s.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
<div class="rr-btns" style="margin-top:20px"><a class="rr-cta" href="/free-estimate?type=${encodeURIComponent(s.type)}">Get a free estimate</a><a class="rr-ghost" href="${BIZ.phoneHref}">Call ${esc(BIZ.phone)}</a></div>
<div class="rr-badges"><span>Free site visit and written quote</span><span>${esc(BIZ.warranty)}</span></div></div>
${photo(s, s.wide ? 'wide' : s.small ? 'tall small' : 'tall')}</div></section>
${featured.map((v) => `<section class="rr-sec" style="padding-top:0"><p class="rr-kick">Watch</p><h2 class="sec">${esc(v.title)}</h2><div class="rr-feature">${video({ ...v, title: v.title })}</div></section>`).join('')}
${related.length ? `<section class="rr-sec" style="padding-top:0"><p class="rr-kick">Our work</p><h2 class="sec">Projects like this</h2><div class="rr-gal">${related.map((g) => photo(g)).join('')}</div><p style="margin:16px 0 0"><a href="/projects">See all projects</a></p></section>` : ''}
${vids.length ? `<section class="rr-sec" style="padding-top:0"><p class="rr-kick">Video</p><h2 class="sec">Watch the work</h2><div class="rr-vids">${vids.map(video).join('')}</div></section>` : ''}
<section class="rr-sec" style="padding-top:0"><p class="rr-kick">Where we work</p><h2 class="sec">${esc(s.name)} across Northeast Florida</h2>${areaChips}</section>${band}`,
  });
}

// Projects
const cats = ['All', ...new Set(GALLERY.map((g) => g.cat))];
pages.push({
  path: '/projects',
  title: `Projects around Northeast Florida | ${BIZ.name}`,
  desc: 'Paver driveways, patios, pool decks and specialty stone work in Jacksonville, St. Johns, Clay County and Nassau County.',
  body: `<section class="rr-sec"><p class="rr-kick">Projects</p><h1 class="pg">Our work around Northeast Florida</h1>
<div class="rr-filter" role="group" aria-label="Filter projects">${cats.map((c, i) => `<button type="button" data-gf="${esc(c)}" class="${i === 0 ? 'on' : ''}" aria-pressed="${i === 0}">${esc(c)}</button>`).join('')}</div>
<div class="rr-gal" id="gal">${GALLERY.map((g) => `<div data-cat="${esc(g.cat)}">${photo(g)}</div>`).join('')}</div></section>
${VIDEOS.length ? `<section class="rr-sec" style="padding-top:0"><p class="rr-kick">Videos</p><h2 class="sec">Watch the work</h2><div class="rr-vids">${VIDEOS.map(video).join('')}</div></section>` : ''}${band}`,
});

// Materials
pages.push({
  path: '/materials',
  title: `Materials: travertine, marble, pavers and porcelain | ${BIZ.name}`,
  desc: 'Travertine and natural marble, plus concrete pavers, brick and clay and large-format porcelain, installed on the right base for Florida soil.',
  body: `<section class="rr-sec"><p class="rr-kick">Travertine, marble and more</p><h1 class="pg">Materials</h1><p class="lead">Randy's soil know-how matters most with stone: the right base keeps a heavy slab flat for decades.</p>
<div class="rr-mat">${MATERIALS.map((m) => `<div>${photo({ ...m, caption: '' })}<b>${esc(m.name)}</b><p>${esc(m.text)}</p></div>`).join('')}</div></section>${band}`,
});

// About
pages.push({
  path: '/about', schema: business,
  title: `About ${BIZ.name} | Hardscape contractor in Jacksonville, FL`,
  desc: 'Randy Metzger has built paver driveways, patios and pool decks in Northeast Florida for over 20 years. The story of Randy & Ray\'s.',
  body: `<section class="rr-sec"><div class="rr-two"><div><p class="rr-kick">About</p><h1 class="pg">Two friends, one standard: when quality counts.</h1>
<p style="color:var(--rr-muted)">Randy Metzger is a veteran who came to Jacksonville in September 2002 with a background in custom cabinetry and construction. He ran crews for a landscape design company, and when it closed he started his own hardscape business with his longtime friend Ray Proctor in 2003. Ray kept his corporate career while co-owning. Since 2021 Randy has run the company on his own.</p>
<p style="color:var(--rr-muted)">For years the company grew entirely on referrals, first from the suppliers who saw the work, then from the homeowners who lived with it.</p>
<div class="rr-badges"><span>Licensed &amp; insured</span><span>${esc(BIZ.warranty)}</span><span>${esc(BIZ.hours)}</span></div></div>
${photo({ pattern: 'p-trav', photo: 'laying-pavers-by-hand.jpg', alt: 'Setting clay pavers by hand with a rubber mallet', caption: '' }, 'tall')}</div></section>
<section class="rr-sec" style="padding-top:0"><p class="rr-kick">Where we work</p><h2 class="sec">Serving all of Northeast Florida</h2>${areaChips}</section>${band}`,
});

// FAQ
pages.push({
  path: '/faq', schema: faqSchema(FAQS),
  title: `Paver and hardscape questions answered | ${BIZ.name}, Jacksonville FL`,
  desc: 'Straight answers on paver driveways, pool decks, patios, materials, warranty, estimates and service areas in Jacksonville and Northeast Florida.',
  body: `<section class="rr-sec"><p class="rr-kick">FAQ</p><h1 class="pg">Questions homeowners ask Randy</h1><p class="lead">Short, straight answers. If yours isn't here, call <a href="${BIZ.phoneHref}">${esc(BIZ.phone)}</a>.</p>${faqList(FAQS)}</section>${band}`,
});

// Free estimate (the 3-step quote form). Works without JavaScript as one long form.
pages.push({
  path: '/free-estimate',
  title: `Get a free estimate | ${BIZ.name}`,
  desc: 'Tell us about your driveway, patio or pool deck. It takes about a minute and Randy replies within one business day.',
  body: `<section class="rr-sec"><div class="rr-two" style="align-items:start"><div><p class="rr-kick">Free estimate</p><h1 class="pg">Tell us about your project</h1><p style="color:var(--rr-muted)">Takes about a minute. Randy replies within one business day, Monday to Friday. We don't accept vendor sales solicitations through our estimate request.</p>
<div class="rr-badges" style="flex-direction:column;gap:8px"><span>No obligation, no pressure</span><span>Site visit and written quote are free</span><span>Or call <a href="${BIZ.phoneHref}">${esc(BIZ.phone)}</a></span></div></div>
<form class="rr-form" id="qform" method="post" action="/api/quote" novalidate>
<div id="qsteps">
<div class="rr-prog" id="qprog" hidden><i class="on"></i><i></i><i></i></div><p class="rr-sm" id="qcount" hidden>Step 1 of 3</p>
<fieldset data-step="1" style="border:0;padding:0;margin:0;display:flex;flex-direction:column;gap:14px;min-width:0"><legend style="padding:0"><h3 style="font-size:19px">What are you planning?</h3></legend>
<div class="rr-tiles" id="qtiles">${PROJECT_TYPES.map((t) => `<button type="button" data-pt="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join('')}</div>
<noscript><label for="q_type_ns">Project type<input id="q_type_ns" name="service" placeholder="Driveway, patio, pool deck..."></label></noscript>
<input type="hidden" name="service" id="q_type" value="">
<div class="rr-btns"><button type="button" class="rr-cta" data-qnext="2" id="qnext1" disabled>Next</button></div></fieldset>
<fieldset data-step="2" style="border:0;padding:0;margin:0;display:flex;flex-direction:column;gap:14px;min-width:0"><legend style="padding:0"><h3 style="font-size:19px" id="qh2">Tell us a little more</h3></legend>
<label for="q_size">Rough size (optional)<input id="q_size" name="size" maxlength="120" placeholder="e.g. 600 sq ft, or a two-car driveway"></label>
<label for="q_desc">What would you like done?<textarea id="q_desc" name="description" maxlength="2000" placeholder="Replace our cracked concrete driveway with pavers, maybe widen it by a few feet"></textarea></label>
<div class="rr-btns"><button type="button" class="rr-ghost" data-qnext="1">Back</button><button type="button" class="rr-cta" data-qnext="3">Next</button></div></fieldset>
<fieldset data-step="3" style="border:0;padding:0;margin:0;display:flex;flex-direction:column;gap:14px;min-width:0"><legend style="padding:0"><h3 style="font-size:19px">Where should Randy reach you?</h3></legend>
<div class="row"><label for="q_first">First name<input id="q_first" name="firstName" maxlength="60" autocomplete="given-name" required></label><label for="q_last">Last name<input id="q_last" name="lastName" maxlength="60" autocomplete="family-name"></label></div>
<div class="row"><label for="q_phone">Phone<input id="q_phone" name="phone" type="tel" maxlength="30" inputmode="tel" autocomplete="tel"></label><label for="q_email">Email<input id="q_email" name="email" type="email" maxlength="120" inputmode="email" autocomplete="email"></label></div>
<label for="q_addr">Property address or town<input id="q_addr" name="address" maxlength="200" placeholder="Street, town" autocomplete="street-address"></label>
<label for="q_when">Best time to call<select id="q_when" name="bestTime">${BEST_TIMES.map((o) => `<option>${esc(o)}</option>`).join('')}</select></label>
${formGuard}
<div class="rr-btns"><button type="button" class="rr-ghost" data-qnext="2">Back</button><button type="submit" class="rr-cta" id="qsend">Send my request</button></div></fieldset>
</div>
${formDone}
</form></div></section>`,
});

// Thank-you page, used when the form is sent without JavaScript.
pages.push({
  path: '/thank-you', noindex: true,
  title: `Thanks | ${BIZ.name}`, desc: 'Your request is with Randy.',
  body: `<section class="rr-sec"><p class="rr-kick">Free estimate</p><h1 class="pg">Thanks. Randy has your request.</h1><p class="lead">You'll get a call within one business day, Monday to Friday. If it's urgent, call <a href="${BIZ.phoneHref}">${esc(BIZ.phone)}</a>.</p><div class="rr-btns"><a class="rr-cta" href="/projects">See projects</a><a class="rr-ghost" href="/">Back to home</a></div></section>`,
});

pages.push({
  path: '/404', noindex: true,
  title: `Page not found | ${BIZ.name}`, desc: 'That page has moved.',
  body: `<section class="rr-sec"><p class="rr-kick">Page not found</p><h1 class="pg">That page has moved.</h1><p class="lead">The site was rebuilt, so some old links changed. Try one of these.</p><div class="rr-btns"><a class="rr-cta" href="/">Home</a><a class="rr-ghost" href="/services">Services</a><a class="rr-ghost" href="/free-estimate">Free estimate</a></div></section>`,
});

// ---- write everything ----
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'assets'), { recursive: true });
for (const p of pages) {
  const file = p.path === '/' ? 'index.html' : `${p.path.slice(1)}.html`;
  mkdirSync(dirname(join(out, file)), { recursive: true });
  writeFileSync(join(out, file), page(p));
}
writeFileSync(join(out, 'assets/site.css'), readFileSync(join(here, 'src/site.css')));
writeFileSync(join(out, 'assets/site.js'), readFileSync(join(here, 'src/site.js')));
if (existsSync(join(here, 'static'))) cpSync(join(here, 'static'), out, { recursive: true });
cpSync(join(here, 'admin'), join(out, 'admin'), { recursive: true });

const indexable = pages.filter((p) => !p.noindex);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map((p) => `  <url><loc>${BIZ.url}${p.path === '/' ? '/' : p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
// robots.txt: everyone may read the public site. AI search and assistant crawlers are
// named on purpose so ChatGPT, Claude, Perplexity, Gemini, Copilot and Apple can find
// and quote us. A crawler named in its own group ignores the `*` group, so each group
// repeats the private paths.
const AI_BOTS = ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot', 'Applebot-Extended', 'Bingbot', 'DuckAssistBot', 'meta-externalagent'];
const privatePaths = 'Allow: /\nDisallow: /admin\nDisallow: /api/\n';
writeFileSync(join(out, 'robots.txt'), `User-agent: *\n${privatePaths}\n${AI_BOTS.map((b) => `User-agent: ${b}`).join('\n')}\n${privatePaths}\nSitemap: ${BIZ.url}/sitemap.xml\n`);

// llms.txt: a plain summary of the business for AI assistants (llmstxt.org format).
// Built from site.mjs so it always matches the pages.
const llms = `# ${BIZ.legalName}

> ${SUMMARY} In the trade since ${BIZ.since}; ${BIZ.legalName} formed in ${BIZ.founded}. Owner: ${BIZ.owner}. ${BIZ.warranty} on most new installations. Free site visit and written estimate.

## Contact

- Phone: ${BIZ.phone}
- Email: ${BIZ.email}
- Hours: ${BIZ.hours}
- Based in: ${BIZ.city}, Florida
- Reply to every request within one business day
- Free estimate form: ${BIZ.url}/free-estimate
- Licensed and insured${BIZ.licence ? `, license #${BIZ.licence}` : ''}

## Service areas

${AREAS.map((a) => `- ${a}, Florida`).join('\n')}

## Services

${SERVICES.map((s) => `- [${s.name}](${BIZ.url}/services/${s.id}): ${s.short}`).join('\n')}

${ALSO}

## Materials

${MATERIALS.map((m) => `- ${m.name}: ${m.text}`).join('\n')}

## Questions and answers

${FAQS.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Pages

- [Home](${BIZ.url}/)
- [Services](${BIZ.url}/services)
- [Projects](${BIZ.url}/projects)
- [Materials](${BIZ.url}/materials)
- [About](${BIZ.url}/about)
- [FAQ](${BIZ.url}/faq)
- [Free estimate](${BIZ.url}/free-estimate)
`;
writeFileSync(join(out, 'llms.txt'), llms);
console.log(`Built ${pages.length} pages into web/dist`);
