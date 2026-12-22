import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../app.mjs';
import { alertMessage, gmailAlert } from '../alert.mjs';
import { memoryStore } from '../store.mjs';

const lead = {
  name: 'Dana Whitfield', phone: '(904) 555-0142', email: 'dana@example.com', service: 'Patio', address: 'Fleming Island',
  size: '', bestTime: 'Any time', description: 'Out back,\nnear the pool', createdAt: '2026-12-22T16:14:00.000Z',
};
function parse(raw) {
  const cut = raw.indexOf('\r\n\r\n');
  const head = raw.slice(0, cut).replace(/\r\n /g, '');
  const text = head.replace(/=\?UTF-8\?B\?(.*?)\?=/g, (m, s) => Buffer.from(s, 'base64').toString());
  return { head, text, body: Buffer.from(raw.slice(cut), 'base64').toString() };
}
async function post(sendAlert, body) {
  const store = memoryStore();
  const server = createApp({ store, sendAlert, verifyToken: async () => ({}) }).listen(0);
  try {
    const r = await fetch(`http://localhost:${server.address().port}/api/quote`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    return { status: r.status, store };
  } finally { server.close(); }
}

test('the email has what Randy needs to call back', () => {
  const m = parse(alertMessage(lead, 'randy@example.com'));
  assert.match(m.text, /Subject: New quote request - Dana Whitfield - Patio - Fleming Island/);
  assert.match(m.head, /^Reply-To: dana@example\.com$/m);
  for (const s of ['Phone: (904) 555-0142', 'Project: Patio', 'Location: Fleming Island', 'near the pool', '11:14']) assert.ok(m.body.includes(s), s);
  assert.ok(!m.body.includes('Size:'));
});

test('a visitor cannot add email headers', () => {
  const raw = alertMessage({ ...lead, name: 'Dana\r\nBcc: x@evil.example', email: 'a,b<c>@evil.example' }, 'randy@example.com');
  const { head } = parse(raw);
  assert.doesNotMatch(head, /^Bcc:/m);
  assert.doesNotMatch(head, /^Reply-To:/m);
});

test('long and accented names survive', () => {
  const name = 'José Ñandú '.repeat(8).trim();
  const raw = alertMessage({ ...lead, name }, 'randy@example.com');
  assert.ok(parse(raw).text.includes(name));
  assert.ok(raw.split('\r\n').every((l) => l.length <= 100));
});

test('it signs in without a key and sends through Gmail, retrying once', async () => {
  const calls = [];
  let failures = 1;
  const fake = async (url, o) => {
    calls.push({ url, o });
    if (url.endsWith('/email')) return new Response('rr-api@p.iam.gserviceaccount.com');
    if (url.endsWith('default/token')) return Response.json({ access_token: 'own' });
    if (url.endsWith(':signJwt')) return Response.json({ signedJwt: 'signed' });
    if (url === 'https://oauth2.googleapis.com/token') return Response.json({ access_token: 'gmail' });
    return failures-- > 0 ? new Response('busy', { status: 503 }) : Response.json({ id: '1' });
  };
  await gmailAlert({ to: 'randy@example.com', fetch: fake })(lead);
  const claims = JSON.parse(JSON.parse(calls.find((c) => c.url.endsWith(':signJwt')).o.body).payload);
  assert.equal(claims.sub, 'randy@example.com');
  assert.equal(claims.scope, 'https://www.googleapis.com/auth/gmail.send');
  const sends = calls.filter((c) => c.url.endsWith('/messages/send'));
  assert.equal(sends.length, 2);
  assert.equal(sends[1].o.headers.Authorization, 'Bearer gmail');
  assert.ok(Buffer.from(JSON.parse(sends[1].o.body).raw, 'base64url').toString().includes('To: randy@example.com'));
});

test('each request sends one alert, spam sends none', async () => {
  const sent = [];
  const send = async (l) => { sent.push(l); };
  // The fields the short home page form sends.
  await post(send, { firstName: 'Dana', phone: '9045550142', service: 'Patio', address: 'Fleming Island' });
  await post(send, { firstName: 'Bot', phone: '9045550142', company: 'spam' });
  assert.deepEqual(sent.map((l) => l.name), ['Dana']);
});

test('the lead is kept when the email fails', async () => {
  const { status, store } = await post(async () => { throw new Error('Gmail is down'); }, { firstName: 'Dana', phone: '9045550142' });
  assert.equal(status, 200);
  const [saved] = await store.listLeads();
  const { activity } = await store.getLead(saved.id);
  assert.ok(activity.some((a) => /did not send/.test(a.text)));
});
