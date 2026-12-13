import { readJSON, validId } from '../lib/store.js';
import { send } from '../lib/push.js';
import { compose } from '../lib/compose.js';

// Sends the nudge for a slot right now, to this device only.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { id, slot = 'night' } = req.body || {};
  if (!validId(id)) return res.status(400).json({ error: 'bad request' });
  const sub = await readJSON(`subs/${id}.json`);
  if (!sub) return res.status(404).json({ error: 'not subscribed' });
  const msg = compose(['morning', 'midday', 'night'].includes(slot) ? slot : 'night', await readJSON(`state/${id}.json`));
  res.json({ result: await send(sub, msg), msg });
}
