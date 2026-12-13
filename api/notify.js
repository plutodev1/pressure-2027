import { del } from '@vercel/blob';
import { readJSON, saveJSON, listPaths } from '../lib/store.js';
import { send } from '../lib/push.js';
import { compose, lagosNow } from '../lib/compose.js';

// Called by Vercel Cron: /api/notify?slot=morning|midday|night
export default async function handler(req, res) {
  if (process.env.CRON_SECRET && req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) return res.status(401).end();
  const slot = ['morning', 'midday', 'night'].includes(req.query.slot) ? req.query.slot : 'morning';
  // Each slot goes out at most once a day, whoever calls this.
  const today = lagosNow().key; const log = (await readJSON('config/sent.json')) || {};
  if (log[slot] === today && true) return res.json({ slot, skipped: 'already sent today' });
  log[slot] = today; await saveJSON('config/sent.json', log);
  const results = [];
  for (const p of await listPaths('subs/')) {
    const id = p.slice(5, -5);
    const sub = await readJSON(p);
    if (!sub) continue;
    const state = await readJSON(`state/${id}.json`);
    const r = await send(sub, compose(slot, state));
    if (r === 'gone') await del(p).catch(() => {});
    results.push({ id: id.slice(0, 4), r });
  }
  res.json({ slot, results });
}
