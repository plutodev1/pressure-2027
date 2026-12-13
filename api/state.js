import { saveJSON, validId } from '../lib/store.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { id, state } = req.body || {};
  if (!validId(id) || !state || typeof state !== 'object') return res.status(400).json({ error: 'bad request' });
  const clean = JSON.parse(JSON.stringify(state).slice(0, 4000));
  await saveJSON(`state/${id}.json`, { ...clean, syncedAt: Date.now() });
  res.json({ ok: true });
}
