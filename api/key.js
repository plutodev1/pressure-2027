import { vapid } from '../lib/push.js';

export default async function handler(req, res) {
  const { publicKey } = await vapid();
  res.setHeader('Cache-Control', 'no-store');
  res.json({ publicKey });
}
