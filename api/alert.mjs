// Emails Randy when a quote request arrives. Sent through the company's own
// Gmail with the Gmail API. There is no password or key: the backend's Google
// account signs a short-lived request, and Google Workspace has to allow it to
// send mail (see "Email alerts" in the README).

const METADATA = 'http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default';
const SCOPE = 'https://www.googleapis.com/auth/gmail.send';
const ADMIN_URL = 'https://randyandrays.com/admin';

// One line only, so nothing a visitor types can add its own email headers.
const line = (v) => String(v || '').replace(/\s+/g, ' ').trim();
const b64 = (s) => Buffer.from(s, 'utf8').toString('base64');

// Email headers are plain ASCII, in encoded pieces of at most 75 characters.
function headerText(s) {
  const parts = [];
  let part = '';
  for (const ch of s) {
    if (Buffer.byteLength(part + ch) > 42) { parts.push(part); part = ''; }
    part += ch;
  }
  parts.push(part);
  return parts.map((p) => `=?UTF-8?B?${b64(p)}?=`).join('\r\n ');
}

export function alertMessage(lead, to) {
  const subject = ['New quote request', line(lead.name), line(lead.service), line(lead.address)].filter(Boolean).join(' - ').slice(0, 200);
  const received = new Date(lead.createdAt).toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'short' });
  const rows = [
    ['Name', line(lead.name)], ['Phone', line(lead.phone)], ['Email', line(lead.email)],
    ['Project', line(lead.service)], ['Location', line(lead.address)], ['Size', line(lead.size)],
    ['Best time to call', line(lead.bestTime)], ['Received', received],
  ].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
  const body = [...rows, ...(lead.description ? ['', 'Details:', lead.description] : []), '', `Open your leads: ${ADMIN_URL}`].join('\n');
  // Pressing Reply writes to the customer.
  const replyTo = /^[a-z0-9._%+'-]+@[a-z0-9.-]+$/i.test(lead.email || '') ? [`Reply-To: ${lead.email}`] : [];
  return [
    `From: ${headerText("Randy & Ray's website")} <${to}>`,
    `To: ${to}`,
    ...replyTo,
    `Subject: ${headerText(subject)}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    b64(body).replace(/.{76}/g, '$&\r\n'),
  ].join('\r\n');
}

// Returns a function that emails one lead to `to`, and throws if it can't.
export function gmailAlert({ to, fetch: get = fetch, clock = Date.now, timeoutMs = 4000 }) {
  async function call(step, url, options, signal) {
    const r = await get(url, { ...options, signal });
    if (!r.ok) throw new Error(`${step} failed (${r.status}): ${(await r.text()).slice(0, 300)}`);
    return r;
  }
  const json = (token, body) => ({
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  async function send(lead) {
    const signal = AbortSignal.timeout(timeoutMs);
    const meta = { headers: { 'Metadata-Flavor': 'Google' } };
    const [account, own] = await Promise.all([
      call('reading the account', `${METADATA}/email`, meta, signal).then((r) => r.text()),
      call('reading the token', `${METADATA}/token`, meta, signal).then((r) => r.json()),
    ]);
    const iat = Math.floor(clock() / 1000);
    const claims = { iss: account.trim(), sub: to, scope: SCOPE, aud: 'https://oauth2.googleapis.com/token', iat, exp: iat + 600 };
    const { signedJwt } = await (await call('signing',
      `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${account.trim()}:signJwt`,
      json(own.access_token, { payload: JSON.stringify(claims) }), signal)).json();
    const { access_token } = await (await call('Gmail permission', 'https://oauth2.googleapis.com/token', {
      method: 'POST',
      body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: signedJwt }),
    }, signal)).json();
    await call('sending', 'https://gmail.googleapis.com/gmail/v1/users/me/messages/send',
      json(access_token, { raw: Buffer.from(alertMessage(lead, to)).toString('base64url') }), signal);
  }

  // One retry: a second copy of an alert is better than none.
  return async (lead) => {
    try { await send(lead); } catch (e) {
      console.warn('lead alert: trying again after', e.message);
      await send(lead);
    }
  };
}
