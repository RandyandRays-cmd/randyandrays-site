import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../app.mjs';
import { memoryStore } from '../store.mjs';

async function start(opts = {}) {
  const store = memoryStore();
  let t = 1_000_000;
  const app = createApp({
    store, adminEmails: ['randy@example.com'], clock: () => (t += 10_000),
    verifyToken: async (tok) => {
      if (tok === 'randy') return { email: 'Randy@example.com', email_verified: true };
      if (tok === 'stranger') return { email: 'x@example.com', email_verified: true };
      throw new Error('bad token');
    }, ...opts,
  });
  const server = app.listen(0);
  const base = `http://localhost:${server.address().port}`;
  const call = (path, { method = 'GET', body, token, form } = {}) => fetch(base + path, {
    method, redirect: 'manual',
    headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), 'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json' },
    body: form ? new URLSearchParams(form) : body ? JSON.stringify(body) : undefined,
  });
  return { store, call, close: () => server.close() };
}
const good = { firstName: 'Dana', lastName: 'Whitfield', phone: '(904) 555-0142', service: 'Patio', address: 'Fleming Island' };

test('a quote request becomes a new lead', async () => {
  const s = await start();
  const r = await s.call('/api/quote', { method: 'POST', body: good });
  assert.equal(r.status, 200);
  const [lead] = await s.store.listLeads();
  assert.equal(lead.name, 'Dana Whitfield');
  assert.equal(lead.stage, 'new');
  assert.equal(lead.source, 'Website form');
  s.close();
});

test('the form needs a name and a way to reach the person', async () => {
  const s = await start();
  assert.equal((await s.call('/api/quote', { method: 'POST', body: { firstName: 'Dana' } })).status, 400);
  assert.equal((await s.call('/api/quote', { method: 'POST', body: { phone: '9045550142' } })).status, 400);
  assert.equal((await s.call('/api/quote', { method: 'POST', body: { firstName: 'D', email: 'nope' } })).status, 400);
  assert.equal((await s.store.listLeads()).length, 0);
  s.close();
});

test('spam is dropped quietly', async () => {
  const s = await start();
  assert.equal((await s.call('/api/quote', { method: 'POST', body: { ...good, company: 'http://spam.example' } })).status, 200);
  assert.equal((await s.call('/api/quote', { method: 'POST', body: { ...good, startedAt: String(1_000_000 + 9_000) } })).status, 200);
  assert.equal((await s.store.listLeads()).length, 0);
  s.close();
});

test('one connection can only send five requests in ten minutes', async () => {
  const s = await start();
  for (let i = 0; i < 5; i++) assert.equal((await s.call('/api/quote', { method: 'POST', body: good })).status, 200);
  assert.equal((await s.call('/api/quote', { method: 'POST', body: good })).status, 429);
  s.close();
});

test('the form still works without JavaScript', async () => {
  const s = await start();
  const r = await s.call('/api/quote', { method: 'POST', form: { firstName: 'Tom', email: 'tom@example.com', service: 'Wall' } });
  assert.equal(r.status, 303);
  assert.equal(r.headers.get('location'), '/thank-you');
  assert.equal((await s.store.listLeads())[0].service, 'Wall');
  s.close();
});

test('only people on the admin list can see leads', async () => {
  const s = await start();
  await s.call('/api/quote', { method: 'POST', body: good });
  assert.equal((await s.call('/api/admin/leads')).status, 401);
  assert.equal((await s.call('/api/admin/leads', { token: 'garbage' })).status, 401);
  assert.equal((await s.call('/api/admin/leads', { token: 'stranger' })).status, 403);
  const r = await s.call('/api/admin/leads', { token: 'randy' });
  assert.equal(r.status, 200);
  assert.equal((await r.json()).leads.length, 1);
  s.close();
});

test('an admin can move a lead, set a quote and add a note', async () => {
  const s = await start();
  await s.call('/api/quote', { method: 'POST', body: good });
  const [{ id }] = await s.store.listLeads();
  let r = await s.call(`/api/admin/leads/${id}`, { method: 'PATCH', token: 'randy', body: { stage: 'quoted', quoteAmount: '9600' } });
  let lead = (await r.json()).lead;
  assert.equal(lead.stage, 'quoted');
  assert.equal(lead.quoteAmount, 9600);
  r = await s.call(`/api/admin/leads/${id}`, { method: 'PATCH', token: 'randy', body: { note: 'Called, left voicemail' } });
  lead = (await r.json()).lead;
  assert.equal(lead.activity.length, 3);
  assert.ok(lead.activity.some((a) => a.text === 'Called, left voicemail' && a.by === 'randy@example.com'));
  assert.equal((await s.call(`/api/admin/leads/${id}`, { method: 'PATCH', token: 'randy', body: { stage: 'nonsense' } })).status, 400);
  assert.equal((await s.call('/api/admin/leads/nope', { method: 'PATCH', token: 'randy', body: { stage: 'won' } })).status, 404);
  s.close();
});

test('an admin can add a lead by hand', async () => {
  const s = await start();
  const r = await s.call('/api/admin/leads', { method: 'POST', token: 'randy', body: { firstName: 'Mike', phone: '904 555 0118', source: 'Referral' } });
  assert.equal(r.status, 200);
  assert.equal((await s.store.listLeads())[0].source, 'Referral');
  s.close();
});
