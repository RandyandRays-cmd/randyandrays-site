// The quote form endpoint and the CRM endpoints.
import express from 'express';
import { STAGES } from './store.mjs';
import { pitchReason, sameSender } from './pitch.mjs';

const STAGE_LABELS = { new: 'New', contacted: 'Contacted', visit: 'Site visit', quoted: 'Quote sent', won: 'Won', done: 'Done', lost: 'Lost', pitch: 'Sales pitch' };
const SOURCES = ['Website form', 'Phone', 'Referral', 'Supplier referral', 'X', 'Other'];
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const clean = (v, max) => {
  if (Array.isArray(v)) v = v.find((x) => typeof x === 'string' && x.trim()) ?? '';
  return typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, max) : '';
};
const now = () => new Date().toISOString();

// Reads the lead fields shared by the public form and the "add a lead" button.
function leadFields(b) {
  const firstName = clean(b.firstName, 60);
  const lastName = clean(b.lastName, 60);
  return {
    firstName, lastName, name: [firstName, lastName].filter(Boolean).join(' '),
    phone: clean(b.phone, 30), email: clean(b.email, 120).toLowerCase(),
    address: clean(b.address, 200), service: clean(b.service, 60) || 'Not sure yet',
    size: clean(b.size, 120), description: clean(b.description, 2000),
    bestTime: clean(b.bestTime, 40) || 'Any time',
  };
}
function leadProblem(l) {
  if (!l.firstName) return 'Add your first name so Randy knows who to ask for.';
  if (!l.phone && !l.email) return 'Add a phone number or email so Randy can reach you.';
  if (l.email && !EMAIL_RE.test(l.email)) return "That email address doesn't look right.";
  if (l.phone && l.phone.replace(/\D/g, '').length < 7) return "That phone number doesn't look right.";
  return null;
}

export function createApp({ store, verifyToken, adminEmails = [], devMode = false, firebase = null, sendAlert = null, clock = Date.now }) {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', true);
  app.use(express.json({ limit: '20kb' }));
  app.use(express.urlencoded({ extended: false, limit: '20kb' }));
  app.use((req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });

  // At most 5 quote requests per address every 10 minutes.
  const hits = new Map();
  function tooMany(ip) {
    const t = clock(), list = (hits.get(ip) || []).filter((x) => t - x < 600_000);
    list.push(t); hits.set(ip, list);
    if (hits.size > 5000) hits.clear();
    return list.length > 5;
  }

  app.get('/api/health', (req, res) => res.json({ ok: true, store: store.kind, dev: devMode, firebase }));

  // Runs after the lead is saved and never throws, so a failed email can't lose
  // a lead or show the customer an error. A failure is noted in the lead's history.
  async function alertRandy(id, lead) {
    if (!sendAlert) return;
    try {
      await sendAlert(lead);
    } catch (e) {
      console.error('lead alert failed', id, e);
      const at = now();
      await store.updateLead(id, { updatedAt: at }, { type: 'update', text: 'The email alert for this request did not send', at, by: 'website' })
        .catch((err) => console.error('could not note the failed alert', id, err));
    }
  }

  // Why a request looks like a sales pitch, or null. If the check itself fails,
  // the request counts as a real customer.
  async function pitchCheck(fields) {
    try {
      if ((await store.listBlocked()).some((l) => sameSender(fields, l))) return 'you marked this sender before';
      return pitchReason(fields);
    } catch (e) {
      console.error('pitch check failed', e);
      return null;
    }
  }

  // ---- public: the free estimate form ----
  app.post('/api/quote', async (req, res) => {
    const b = req.body || {};
    const wantsHtml = req.is('application/x-www-form-urlencoded');
    const finish = () => (wantsHtml ? res.redirect(303, '/thank-you') : res.json({ ok: true }));
    const fail = (code, error) => (wantsHtml ? res.status(code).type('text').send(`${error} Go back and try again, or call (904) 874-5800.`) : res.status(code).json({ ok: false, error }));
    try {
      // Spam: a hidden field people never see, and forms sent faster than a person can type.
      // Spam gets the same "thanks" so the sender learns nothing.
      const started = Number(clean(b.startedAt, 20));
      if (clean(b.company, 200) || (started && clock() - started < 3000)) return finish();
      if (tooMany(req.ip)) return fail(429, 'Too many requests from this connection. Please call instead.');
      const fields = leadFields(b);
      const problem = leadProblem(fields);
      if (problem) return fail(400, problem);
      const pitch = await pitchCheck(fields);
      const at = now();
      const lead = { ...fields, source: 'Website form', stage: pitch ? 'pitch' : 'new', ...(pitch && { pitchBy: 'filter' }), quoteAmount: null, page: clean(b.page, 200), referrer: clean(b.referrer, 300), createdAt: at, updatedAt: at };
      const id = await store.createLead(lead, { type: 'created', text: `Request received from the website form${pitch ? `. Set aside as a sales pitch: ${pitch}` : ''}`, at, by: 'website' });
      // A pitch gets the same "thanks" as anyone else, but no email to Randy.
      if (!pitch) await alertRandy(id, lead);
      return finish();
    } catch (e) {
      console.error('quote failed', e);
      return fail(500, "Sorry, that didn't go through.");
    }
  });

  // ---- admin: the CRM, signed-in admins only ----
  const admin = express.Router();
  const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);
  admin.use(async (req, res, next) => {
    try {
      const m = /^Bearer (.+)$/.exec(req.get('authorization') || '');
      if (!m) return res.status(401).json({ ok: false, error: 'Sign in first.' });
      const who = await verifyToken(m[1]);
      const email = String(who?.email || '').toLowerCase();
      if (!email || who.email_verified === false) return res.status(401).json({ ok: false, error: 'Sign in first.' });
      if (!adminEmails.includes(email)) return res.status(403).json({ ok: false, error: `${email} is not on the admin list.` });
      req.adminEmail = email;
      next();
    } catch {
      res.status(401).json({ ok: false, error: 'Your sign-in expired. Sign in again.' });
    }
  });

  admin.get('/me', (req, res) => res.json({ ok: true, email: req.adminEmail, stages: STAGES.map((id) => ({ id, label: STAGE_LABELS[id] })), sources: SOURCES }));

  admin.get('/leads', wrap(async (req, res) => res.json({ ok: true, leads: await store.listLeads() })));

  admin.get('/leads/:id', wrap(async (req, res) => {
    const lead = await store.getLead(req.params.id);
    return lead ? res.json({ ok: true, lead }) : res.status(404).json({ ok: false, error: 'Lead not found.' });
  }));

  // Add a lead by hand (a phone call, a referral).
  admin.post('/leads', wrap(async (req, res) => {
    const b = req.body || {};
    const fields = leadFields(b);
    if (!fields.firstName) return res.status(400).json({ ok: false, error: 'Add a first name.' });
    if (fields.email && !EMAIL_RE.test(fields.email)) return res.status(400).json({ ok: false, error: "That email address doesn't look right." });
    const source = SOURCES.includes(b.source) ? b.source : 'Other';
    const at = now();
    const id = await store.createLead(
      { ...fields, source, stage: 'new', quoteAmount: null, page: '', referrer: '', createdAt: at, updatedAt: at },
      { type: 'created', text: `Lead added by hand (${source})`, at, by: req.adminEmail });
    res.json({ ok: true, id });
  }));

  // Move a lead to another stage, set the quote amount, or add a note.
  admin.patch('/leads/:id', wrap(async (req, res) => {
    const b = req.body || {};
    const current = await store.getLead(req.params.id);
    if (!current) return res.status(404).json({ ok: false, error: 'Lead not found.' });
    const at = now(), patch = { updatedAt: at }, notes = [];
    if (b.stage !== undefined) {
      if (!STAGES.includes(b.stage)) return res.status(400).json({ ok: false, error: 'Unknown stage.' });
      if (b.stage !== current.stage) { patch.stage = b.stage; if (b.stage === 'pitch') patch.pitchBy = 'admin'; notes.push(`Moved to ${STAGE_LABELS[b.stage]}`); }
    }
    if (b.quoteAmount !== undefined) {
      const n = b.quoteAmount === null || b.quoteAmount === '' ? null : Number(b.quoteAmount);
      if (n !== null && !(Number.isFinite(n) && n >= 0 && n < 10_000_000)) return res.status(400).json({ ok: false, error: 'The quote amount should be a number.' });
      if (n !== current.quoteAmount) { patch.quoteAmount = n; notes.push(n === null ? 'Quote amount cleared' : `Quote amount set to $${Math.round(n).toLocaleString('en-US')}`); }
    }
    const note = clean(b.note, 2000);
    const activity = note
      ? { type: 'note', text: note, at, by: req.adminEmail }
      : notes.length ? { type: 'update', text: notes.join('. '), at, by: req.adminEmail } : null;
    if (note && notes.length) activity.text = `${notes.join('. ')}. ${note}`;
    if (!activity) return res.json({ ok: true, lead: current });
    await store.updateLead(req.params.id, patch, activity);
    res.json({ ok: true, lead: await store.getLead(req.params.id) });
  }));

  admin.use((err, req, res, next) => { console.error('admin failed', err); res.status(500).json({ ok: false, error: 'Something went wrong. Try again.' }); });
  app.use('/api/admin', admin);
  app.use('/api', (req, res) => res.status(404).json({ ok: false, error: 'Not found.' }));
  return app;
}
