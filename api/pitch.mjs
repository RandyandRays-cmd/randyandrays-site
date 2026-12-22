// Spots sales pitches sent through the quote form. A pitch is still saved, but
// it goes to "Sales pitch" in the CRM instead of "New" and sends no email.
// The rules lean toward letting a pitch through: missing one costs Randy a tap,
// while hiding a customer could cost him a job.

// Things a seller says and a customer doesn't. One is enough.
const STRONG = [
  ['offers SEO or marketing', /\b(seo|marketing|advertising|web ?design|web development|lead gen(eration)?|social media|ppc)\s+(services?|agency|company|firm|packages?|experts?|specialists?|campaigns?)\b/, true],
  ['offers more leads or customers', /\b(more|new|qualified|exclusive|quality|extra|additional|steady|consistent|pre-?screened)\s+(\w+\s+){0,3}leads\b|\blead gen(eration)?\b|\bleads for (your|contractors)\b/],
  ['offers more leads or customers', /\b(get|bring|send|give|book|help|helping|land|find|win)\s+you\s+(\w+\s+){0,4}(leads|customers|clients|jobs|appointments|calls|projects)\b/],
  ['offers search rankings', /\b(your|you'?re not|you are not|you aren'?t)\s+(\w+\s+){0,4}(rank(ing|ings)?|showing up)\b|\brank(ing)?\s+(you\s+)?(higher|#? ?1|number one|on (google|the first page))\b|\b((first|top) (page|spot)|top) (of|on|in) google\b|\blocal search\b/],
  ['offers website work', /\b(redesign|rebuild|update|improve|audit|optimi[sz]e|revamp)\w*\s+(of\s+)?your\s+(\w+\s+)?(web ?site|site|online presence)\b|\b(errors|issues|problems) (on|with) your (web ?site|site)\b/],
  ['offers business financing', /\b(business|merchant|working capital)\s+(loans?|funding|financing|cash advance|line of credit)\b|\bworking capital\b|\bmerchant (services|account|processing)\b/],
  ['offers office or phone services', /\bvirtual (assistants?|receptionists?)\b|\b(answering|payroll|bookkeeping|credit card processing) services?\b/, true],
  ['offers estimating services', /\b(provide|offer|offering|specialize in)\s+(\w+\s+){0,5}(estimating|take-?offs?|estimation)\b/],
  ['sales pitch wording', /\bgrow(ing)? your (\w+\s+)?(business|company|revenue|sales)\b|\b(increase|boost|double|skyrocket) your (\w+\s+){0,2}(sales|revenue|traffic|leads|visibility|bookings|business)\b/],
  ['sales pitch wording', /\b(book|schedule|hop on|jump on|open to|free for|available for)\s+(a|an)\s+(\w+[\s-]+){0,3}(demo|zoom|discovery call|sales call|strategy call)\b/],
  ['offers ads or online marketing', /\b(we|i)('ll)?\s+(can\s+|also\s+)?(run|manage|build|create|design|fix|handle|do)\s+(\w+\s+){0,4}(ads|web ?sites|apps|seo|landing pages|social media|google (business )?(profile|listing)s?)\b/],
  ['offers ads or online marketing', /\byour (google|facebook|yelp|online)\s+(\w+\s+){0,2}(profile|listing|presence|reputation|ranking|reviews|visibility)\s+(is|are|isn't|aren't|could|needs?)\b/],
  ['offers more leads or customers', /\b(help|get|send|bring|connect) you\s+(\w+\s+){0,2}((\d+|five)[ -]star reviews|more reviews|(with )?homeowners)\b|\b(ready to buy|per (booked|qualified) (estimate|lead|appointment|call))\b/],
  ['offers business financing', /\b(do you need|we (offer|provide))\s+(\w+\s+){0,2}(funding|capital)\b|\b(same[ -]day|pre-?approved|instant) (approval|funding|for (a|up))\b/],
  ['offers office or phone services', /\bai (receptionist|assistant|agent|chatbot|phone)s?\b/],
  ['wants to buy the business', /\b(selling|sell|buy|buying|acquire|acquiring) your (\w+\s+)?(business|company)\b/],
];

// Things a seller often says and a customer sometimes does. Two are needed.
const WEAK = [
  ['came across the website', /\b(came across|visited|reviewed|looking at|looked at|checked out|browsing)\s+your\s+(web ?site|site|business|company|google)\b/],
  ['talks about marketing', /\b(seo|backlinks?|google ads|facebook ads|digital marketing|web traffic|conversions?|roi)\b/],
  ['sells to contractors', /\b(help|helping|work with|working with|partner with)\s+(\w+\s+){0,4}(contractors|hardscapers|companies like yours|businesses like yours|business owners|small businesses)\b/],
  ['sells to contractors', /\b(for|to) (contractors|hardscapers|small businesses|home service (businesses|companies)|businesses|companies)( like you(rs)?)?\b|\bcontractors like you\b|\bfor your (business|company|office|team|crew)\b/],
  ['offers a service', /\b(we|i)\s+(can\s+)?(offer|provide|specialize in)\b|\bour (services|agency|platform|software|catalog(ue)?|products|clients)\b/],
  ['sells products', /\bwe are an?\s+(\w+\s+){0,3}(manufacturer|supplier|wholesaler|distributor|agency)\b/],
  ['quotes trade pricing', /\b(competitive|wholesale|factory) (prices|pricing)\b/],
  ['sales pitch wording', /\b(free (trial|demo|audit|consultation)|no obligation|limited time|partnership opportunity|decision maker|business owner|quick (call|chat)|unsubscribe|reply (for|yes|stop)|taking on (more|new) (jobs|work|clients|projects)|opt out)\b/],
  ['makes an offer', /\b(we|i) (sell|supply)\b|\b(we|i) can (help|get|send|build|save|fix|bring|offer) (you|your|a new|that)\b|\b(want us to|you qualify|lower your|would you like to be|save (you )?money on|we help)\b/],
  ['talks about running a business', /\b(new web ?site|web designer|workers'? comp|insurance rates?|uniforms|laborers|directory|crm|outsourc(e|ing)|homeowners in your area|(jobs|leads|calls) (a|per|every) (week|month)|your (marketing|online presence|business is)|website audit)\b/],
  ['contains a web link', /https?:\/\/|\bwww\./],
];

// A person describing their own place, or a contractor with work to hand out.
const CUSTOMER = /\b(my|our)\s+((\w+|\d+)\s+){0,3}(driveway|patio|pool|backyard|back yard|front yard|yard|house|home|property|walkway|lanai|deck|garage|building|project|site|clubhouse|courtyard|parking lot|entrance|pavers|wall|hoa)\b|\b(need|needs|want|looking for|looking to (hire|install|replace|build)|hire)\s+(\w+\s+){0,5}(pavers?|driveway|patio|pool deck|walkway|retaining wall|wall|fire ?pit|outdoor kitchen|pergola|hardscap\w*|subcontractor|sub|repairs?|sealing|quote|estimate|bid)\b|\b(a|the) (general contractor|gc|(pool|home|custom home) builder|landscape architect|property manager)\b|\bgc here\b|\b(bid|bidding|bids) (our|on|the|due|for)\b/;

// "I need a patio at my SEO company" names a business without offering one.
const OFFER = /\b(we|i|our (team|company|agency))\s+(can\s+|also\s+)?(offer|provide|specialize|help|do|are|have)\b|\bfor your\b|\byour (business|company|website|web site|site)\b|\binterested in\b/;

export function pitchReason(lead) {
  const text = [lead.description, lead.size, lead.address, lead.service].filter(Boolean).join(' \n ')
    .toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ');
  const customer = CUSTOMER.test(text);
  const offer = OFFER.test(text);
  let score = 0;
  const reasons = new Set();
  for (const [why, re, needsOffer] of STRONG) if (re.test(text) && (!needsOffer || offer)) { score += 2; reasons.add(why); }
  for (const [why, re] of WEAK) if (re.test(text)) { score += 1; reasons.add(why); }
  return score >= (customer ? 4 : 2) ? [...reasons].join(', ') : null;
}

const digits = (p) => String(p || '').replace(/\D/g, '').slice(-10);

// True when the request comes from a phone or email Randy already marked.
export function sameSender(a, b) {
  const p = digits(a.phone);
  return Boolean((a.email && a.email === b.email) || (p.length >= 7 && p === digits(b.phone)));
}
