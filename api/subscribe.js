import { saveJSON, validId } from '../lib/store.js';
import { send } from '../lib/push.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { id, subscription } = req.body || {};
  if (!validId(id) || !subscription?.endpoint) return res.status(400).json({ error: 'bad request' });
  await saveJSON(`subs/${id}.json`, subscription);
  const r = await send(subscription, { title: 'Notifications on 🔥', body: "I'll nudge you morning, midday and night. Feel good first. Then push hard.", tag: 'welcome', url: './' });
  res.json({ ok: true, test: r });
}
