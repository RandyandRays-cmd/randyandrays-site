// Starts the backend. On Cloud Run it uses Firestore and Google sign-in.
// Locally, `npm run dev` uses an in-memory store, also serves the built site,
// and lets you into /admin without signing in.
import express from 'express';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.mjs';
import { gmailAlert } from './alert.mjs';
import { memoryStore, firestoreStore } from './store.mjs';

const devMode = process.env.STORE === 'memory';
if (devMode && process.env.K_SERVICE) throw new Error('STORE=memory must never be set on Cloud Run.');

const adminEmails = (process.env.ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
let store, verifyToken, sendAlert = null;
if (devMode) {
  store = memoryStore();
  adminEmails.push('dev@localhost');
  verifyToken = async () => ({ email: 'dev@localhost', email_verified: true });
  sendAlert = async (lead) => console.log(`(dev) would email an alert for ${lead.name}`);
} else {
  store = await firestoreStore();
  const { getAuth } = await import('firebase-admin/auth');
  verifyToken = (t) => getAuth().verifyIdToken(t);
  if (process.env.ALERT_EMAIL) sendAlert = gmailAlert({ to: process.env.ALERT_EMAIL });
  else console.warn('ALERT_EMAIL is empty: nobody is emailed about new quote requests.');
  if (!adminEmails.length) console.warn('ADMIN_EMAILS is empty: nobody can open the CRM yet.');
}

// Public sign-in settings for the /admin page (a web API key is not a secret).
const projectId = process.env.GOOGLE_CLOUD_PROJECT || process.env.GCLOUD_PROJECT || '';
const firebase = process.env.FIREBASE_WEB_API_KEY && projectId
  ? { apiKey: process.env.FIREBASE_WEB_API_KEY, authDomain: `${projectId}.firebaseapp.com`, projectId }
  : null;

const app = createApp({ store, verifyToken, adminEmails, devMode, firebase, sendAlert });

if (devMode) {
  const dist = fileURLToPath(new URL('../web/dist', import.meta.url));
  if (existsSync(dist)) {
    // Match Firebase Hosting's clean URLs: /services serves services.html even
    // though a services/ folder also exists, and /404.html is the not-found page.
    app.use((req, res, next) => {
      const clean = req.path.replace(/\/+$/, '');
      if (clean && !/\.[a-z0-9]+$/i.test(clean) && existsSync(join(dist, `${clean}.html`))) req.url = `${clean}.html`;
      else if (clean && existsSync(join(dist, clean, 'index.html'))) req.url = `${clean}/index.html`;
      next();
    });
    app.use(express.static(dist, { extensions: ['html'], redirect: false }));
    app.use((req, res) => res.status(404).sendFile(join(dist, '404.html')));
  }
}

const port = Number(process.env.PORT) || 8080;
app.listen(port, () => console.log(`rr-api listening on ${port} (${store.kind}${devMode ? ', dev mode' : ''})`));
