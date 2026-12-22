// Where leads are kept. Firestore in production; a simple in-memory list for
// local development and tests (STORE=memory).

export const STAGES = ['new', 'contacted', 'visit', 'quoted', 'won', 'done', 'lost', 'pitch'];

export function memoryStore() {
  const leads = new Map();
  let n = 0;
  return {
    kind: 'memory',
    async createLead(lead, activity) {
      const id = `lead${++n}`;
      leads.set(id, { ...lead, activity: [activity] });
      return id;
    },
    async listLeads() {
      return [...leads.entries()]
        .map(([id, { activity, ...l }]) => ({ id, ...l }))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    },
    // Senders Randy himself marked as sales pitches.
    async listBlocked() {
      return [...leads.values()].filter((l) => l.stage === 'pitch' && l.pitchBy === 'admin');
    },
    async getLead(id) {
      const l = leads.get(id);
      if (!l) return null;
      const { activity, ...rest } = l;
      return { id, ...rest, activity: [...activity].sort((a, b) => b.at.localeCompare(a.at)) };
    },
    async updateLead(id, patch, activity) {
      const l = leads.get(id);
      if (!l) return false;
      Object.assign(l, patch);
      if (activity) l.activity.push(activity);
      return true;
    },
  };
}

export async function firestoreStore() {
  const { initializeApp, getApps } = await import('firebase-admin/app');
  const { getFirestore } = await import('firebase-admin/firestore');
  if (!getApps().length) initializeApp();
  const db = getFirestore();
  const col = db.collection('leads');
  return {
    kind: 'firestore',
    async createLead(lead, activity) {
      const ref = col.doc();
      const batch = db.batch();
      batch.set(ref, lead);
      batch.set(ref.collection('activity').doc(), activity);
      await batch.commit();
      return ref.id;
    },
    async listLeads() {
      const snap = await col.orderBy('createdAt', 'desc').limit(500).get();
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    },
    async listBlocked() {
      const snap = await col.where('stage', '==', 'pitch').get();
      return snap.docs.map((d) => d.data()).filter((l) => l.pitchBy === 'admin');
    },
    async getLead(id) {
      const ref = col.doc(id);
      const [doc, act] = await Promise.all([ref.get(), ref.collection('activity').orderBy('at', 'desc').limit(200).get()]);
      if (!doc.exists) return null;
      return { id, ...doc.data(), activity: act.docs.map((d) => d.data()) };
    },
    async updateLead(id, patch, activity) {
      const ref = col.doc(id);
      if (!(await ref.get()).exists) return false;
      const batch = db.batch();
      batch.update(ref, patch);
      if (activity) batch.set(ref.collection('activity').doc(), activity);
      await batch.commit();
      return true;
    },
  };
}
