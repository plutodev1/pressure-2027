import * as webpush from 'web-push';
import { readJSON, saveJSON } from './store.js';

// VAPID keys are generated once on the server and kept in the private Blob store.
let keys;
export async function vapid() {
  if (keys) return keys;
  keys = await readJSON('config/vapid.json');
  if (!keys) { keys = webpush.generateVAPIDKeys(); await saveJSON('config/vapid.json', keys); }
  webpush.setVapidDetails('mailto:favourekeleme58@gmail.com', keys.publicKey, keys.privateKey);
  return keys;
}

export async function send(sub, payload) {
  await vapid();
  try {
    await webpush.sendNotification(sub, JSON.stringify(payload), { TTL: 60 * 60 * 6, urgency: 'high' });
    return 'sent';
  } catch (e) {
    return e.statusCode === 404 || e.statusCode === 410 ? 'gone' : `error ${e.statusCode || e.message}`;
  }
}
