/* Pressure 2027 — daily check-in for the Year of Pressure.
   All data lives in this device's localStorage. Use Review → Backup to export/import. */
(() => {
'use strict';

// ---------- Content (from "2027: My Year of Pressure") ----------
const RULE = 'Feel good first. Then push hard.';
const GOALS_DUE = { role: '2027-06-30', ajo: '2027-09-30', cc: '2027-09-30' };

const DIALOGUES = {
  behind: { t: 'When I feel behind', b: "I am not behind. Everything I've asked for is already lined up for me. My only job today is to feel good enough to see the next step, and then take it. Other people's timelines are not mine. I am exactly where I need to be to receive what's coming." },
  rejection: { t: 'When I get a rejection', b: "This \"no\" just sharpened what I want. In the moment it happened, a better path was already created for me. I don't need to fight this — I just need to stay open so I can see the next door. Something better is on its way, and I'm ready for it." },
  money: { t: 'When money is tight', b: "Abundance flows to me through many channels, some I can't even see yet. I don't have to squeeze it out of one place. When I do what I love — building, teaching, connecting people — I open more doors for it to find me." },
  doubt: { t: 'When I doubt my skills', b: "I have gifts that people need. I don't need to be like anyone else. I build with the tools of my time, I bring people together, and I explain things so people understand. That is rare, and it's valuable. I am already enough." },
  tired: { t: "When I'm tired of pushing", b: "Pressure doesn't mean pain. I can rest and still be powerful. I'll find one thing that feels good right now, and let that be today's win. Tomorrow I'll press again — from a better place." },
  web3: { t: 'For my Web3 life', b: "I'm building the future of money for my people — Ajo circles onchain, builders in Port Harcourt, Africa in the room. Every hackathon, every event, every DM is part of a path that's already laid out for me. I don't chase opportunities; I line up with them, show up ready, and they find me." },
};
const LINES = [
  'Feel good first. Then push.',
  'Every "no" is an asking. The answer is already on its way.',
  "I don't grind. I press.",
  'Small reps, every day.',
  "I'm not chasing success. I'm showing it.",
  'Down is data, not destiny.',
  'One more push from a better place.',
  '2027: pressure in everything I do.',
];
const BELIEFS = [
  ['Every problem is an asking.', 'A rejection, a slow month, a failed demo — it creates the desire for something better. Contrast is fuel.'],
  ['What I want is already given.', "It exists before it shows up. I don't chase it; I line up with it."],
  ['Allowing is my part.', 'Ask → create → allow → manifest → receive. The allowing is my thoughts.'],
  ['My emotions are my dashboard.', 'A low feeling means my thinking drifted. I correct course, I don\'t quit.'],
  ['Do what I love, love what I do.', 'That high feeling opens doors — sometimes from directions I never expected.'],
  ["I'm already a success.", '2027 is me showing it.'],
];
const DOWN_STEPS = [
  ['Name it.', '"I\'m feeling ___ right now." No judgement — it\'s just the dashboard reading.'],
  ['Remember what it means.', "This feeling only tells me my thoughts have drifted from what's true about me. It's not a verdict on my life."],
  ['Find relief, not perfection.', 'Reach for a thought that feels slightly better. Not "everything is amazing," just better than now.'],
  ['Read a dialogue.', 'Say it slowly.'],
  ['Take one small push.', 'One DM, one commit, one paragraph, one call.'],
  ['Rest is allowed.', "If I'm truly drained, I rest without guilt and come back tomorrow."],
];
const MONTH_FOCUS = {
  '2026-12': 'We start now: press every day to 31 Dec, send the SOW, pick January\'s 3 moves, write the 2026 wins.',
  '2027-01': 'Routine done 31 days straight. Codex onboarding. Portfolio updated. 4 applications. Arbitrum build planned.',
  '2027-02': 'Arbitrum Open House build shipped. SCF Instaward work moving. 4 applications.',
  '2027-03': 'First ChainConnect event of 2027. 4 applications. Q1 review: are all 3 goals on track?',
};
const QUARTER_FOCUS = ['', 'Foundation', 'Ship & show: AjoBook to mainnet, big ChainConnect event, content engine running.', 'Scale: grow users and community, grants and partnerships, speaking.', 'Harvest: collect results, tell the story, set up 2028.'];
const KEY_DATES = [
  ['2026-12-31', 'Send back the SCF Instaward SOW'],
  ['2027-01-15', 'Portfolio + LinkedIn updated'],
  ['2027-02-08', 'Arbitrum Open House Buildathon starts'],
  ['2027-06-30', 'DevRel role deadline · SCF Build Award applied · "Not in 2027" check'],
  ['2027-07-31', 'AjoBook on mainnet'],
  ['2027-09-30', '100 AjoBook users · 10 circles · 1,000 ChainConnect members'],
];
const MILESTONES = [
  ['sow', 'SCF Instaward SOW sent', '2026-12-31'],
  ['arb', 'Arbitrum Open House entry shipped', '2027-02-08'],
  ['scf', 'SCF Build Award applied', '2027-06-30'],
  ['mainnet', 'AjoBook on mainnet', '2027-07-31'],
  ['circles', '10 real Ajo circles running', '2027-09-30'],
];
const ROLE_STEPS = [
  ['portfolio', 'Portfolio + LinkedIn updated', '2027-01-15'],
  ['codex', 'Codex Ambassador onboarded', '2027-01-31'],
];
const WEB3_MOVES = [['code', 'Shipped code'], ['post', 'Posted'], ['dm', 'DM\'d a builder'], ['apply', 'Applied'], ['community', 'Helped community']];
const PREP = [
  ['read', 'Read the plan doc and edit my targets'],
  ['tracker', 'Set up this app + Bedtime Audit'],
  ['jan3', "Pick January's top 3 pressure moves"],
  ['wins', 'Write my 2026 wins list'],
];
const WINS_2026 = [
  'Graduated from UNIPORT with a 2:1 in Agricultural Economics',
  'Hosted Stellar Build & Beyond: Port Harcourt — 3 days, 70+ attendees',
  'Became Operations Lead, Nigeria at Humyn Labs; paid out 400k+ naira to contributors',
  'Built AjoBook on Monad, Arbitrum and Stellar; pitched at Boundless Build Day Uyo',
  'Grew ChainConnect NG to 300+ members',
  'Got into the OpenAI Codex Ambassador program',
];

// ---------- Icons ----------
const I = {
  flame: '<svg viewBox="0 0 24 24"><defs><linearGradient id="fg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff3d14"/><stop offset="1" stop-color="#ffa45c"/></linearGradient></defs><path fill="url(#fg)" d="M12 2c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2.6 1.1-4.3 2.4-5.4.2 1.8 1 2.7 1.9 3C10.8 6.4 11.4 3.9 12 2z"/><path fill="#fff" opacity=".9" d="M12 12c.8 1.4 2.3 2.3 2.3 4.4a2.3 2.3 0 0 1-4.6 0c0-1.1.5-1.9 1.1-2.4.1.7.4 1.1.7 1.2-.2-1.3.1-2.4.5-3.2z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5c3-1.5 7-1.5 10 1 3-2.5 7-2.5 10-1v14c-3-1.5-7-1.5-10 1-3-2.5-7-2.5-10-1z"/><path d="M12 6v14"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
  gym: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  chain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1"/><path d="M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 4v6h6V4"/></svg>',
  goals: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 20l6-12 4 7 3-4 5 9z"/></svg>',
  quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 6h16v10H9l-5 4z"/></svg>',
  stats: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 20V11M12 20V5M18 20v-6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 8v5M12 17h.01"/><circle cx="12" cy="12" r="9"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
};

// ---------- Dates ----------
const params = new URLSearchParams(location.search);
function now() {
  const o = params.get('date');
  if (o) { const [y, m, d] = o.split('-').map(Number); const t = new Date(); t.setFullYear(y, m - 1, d); return t; }
  return new Date();
}
const pad = n => String(n).padStart(2, '0');
const key = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const daysBetween = (a, b) => Math.round((parse(key(b)) - parse(key(a))) / 864e5);
const todayKey = () => key(now());
const DOW = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const fmtDate = k => { const d = parse(k); return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`; };
function weekId(d) { // ISO week
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day);
  const y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return `${t.getUTCFullYear()}-W${pad(Math.ceil(((t - y0) / 864e5 + 1) / 7))}`;
}
const monthKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;

// ---------- State ----------
const STORE = 'pressure2027';
const blankDay = () => ({ dialogue: false, moves: [{ t: '', d: false }, { t: '', d: false }, { t: '', d: false }], deep: false, web3: [], feeling: null, lifted: false, gym: false, audit: { pushed: '', good: ['', '', ''], asked: '', tomorrow: '' }, auditDone: false, score: null, rest: false });
const defaults = () => ({
  v: 1, onboarded: false, name: 'Favour', gymDays: [1, 3, 5], accountability: '',
  days: {}, cc: [{ d: '2026-12-13', n: 300 }], ajo: [{ d: '2026-12-13', n: 0 }],
  apps: [], rejections: [], roleLanded: false, ms: {}, roleSteps: {}, prep: {}, events: 0, grants: 0, hacks: 0,
  weekly: {}, monthly: {}, celebrated: {}, codexPieces: 0, ionetPieces: 0, talks: 0,
});
let S;
try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(STORE) || '{}')); } catch { S = defaults(); }
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch {} if (typeof syncSoon === 'function') syncSoon(); };
function day(k = sel) {
  if (!S.days[k]) S.days[k] = blankDay();
  const d = S.days[k]; const b = blankDay();
  for (const x in b) if (d[x] === undefined) d[x] = b[x];
  return d;
}
const peek = k => S.days[k];

// ---------- Rules ----------
const pressed = d => !!d && (d.rest || (d.auditDone && d.score != null && d.moves.some(m => m.d)));
function streak() {
  let d = now();
  if (!pressed(peek(key(d)))) d = addDays(d, -1);
  let n = 0;
  while (pressed(peek(key(d)))) { n++; d = addDays(d, -1); }
  return n;
}
function bestStreak() {
  const keys = Object.keys(S.days).filter(k => pressed(S.days[k])).sort();
  let best = 0, run = 0, prev = null;
  for (const k of keys) { run = prev && daysBetween(parse(prev), parse(k)) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = k; }
  return best;
}
const restUsedThisWeek = (k = todayKey()) => Object.keys(S.days).some(x => x !== k && S.days[x].rest && weekId(parse(x)) === weekId(parse(k)));
const isGymDay = d => S.gymDays.includes(d.getDay());
const appsInMonth = mk => S.apps.filter(a => a.d.startsWith(mk)).length;
const latest = arr => arr.length ? arr[arr.length - 1].n : 0;
function gymThisWeek() {
  const w = weekId(now());
  return Object.keys(S.days).filter(k => S.days[k].gym && weekId(parse(k)) === w).length;
}
function lowStreak() { // consecutive recent days with score <= 4
  let n = 0, d = addDays(now(), -1);
  for (let i = 0; i < 7; i++) { const x = peek(key(d)); if (x && x.score != null && x.score <= 4) { n++; d = addDays(d, -1); } else break; }
  return n;
}
function pace(current, start, target, startKey, dueKey) {
  const total = daysBetween(parse(startKey), parse(dueKey));
  const gone = Math.max(0, Math.min(total, daysBetween(parse(startKey), now())));
  const expected = start + (target - start) * (gone / total);
  const left = Math.max(1, daysBetween(now(), parse(dueKey)));
  const perMonth = Math.max(0, Math.ceil((target - current) / (left / 30.4)));
  return { expected: Math.round(expected), ahead: current >= expected, perMonth, left };
}
function monthFocus() {
  const d = now(); const mk = monthKey(d);
  if (MONTH_FOCUS[mk]) return MONTH_FOCUS[mk];
  if (d.getFullYear() === 2027) return `Q${Math.floor(d.getMonth() / 3) + 1}: ${QUARTER_FOCUS[Math.floor(d.getMonth() / 3) + 1]}`;
  return 'Keep pressing.';
}
function dialogueKeyForToday() {
  const d = peek(todayKey());
  if (S.rejections.some(r => r.d === todayKey())) return 'rejection';
  if (d && d.feeling === 'low') return lowStreak() >= 2 ? 'tired' : 'behind';
  if (lowStreak() >= 2) return 'tired';
  const keys = Object.keys(DIALOGUES);
  const doy = daysBetween(new Date(now().getFullYear(), 0, 1), now());
  return keys[doy % keys.length];
}
const lineOfDay = () => LINES[daysBetween(new Date(2026, 0, 1), now()) % LINES.length];

function coach() {
  const out = []; const n = now(); const h = n.getHours(); const tk = todayKey(); const d = day(tk);
  const y = peek(key(addDays(n, -1)));
  const push = (icon, t, b, act, fn) => out.push({ icon, t, b, act, fn });

  if (!S.push) push('bolt', 'Turn on reminders', isStandalone() ? 'Morning, midday and night nudges that know what you have and haven\'t done today.' : 'Add this app to your Home Screen first (Share → Add to Home Screen), then open it from there.', isStandalone() ? 'Turn on' : null, 'push');
  if (n < new Date(2027, 0, 1)) {
    const left = daysBetween(n, new Date(2027, 0, 1));
    const done = PREP.filter(p => S.prep[p[0]]).length;
    push('flame', `We start now · ${left} day${left === 1 ? '' : 's'} to 2027`, `Every day from today counts. Walk into 1 January with a ${left}-day streak already burning. ${done}/${PREP.length} prep steps done.`, 'Open prep', 'prep');
  }
  if (d.feeling === 'low' && !d.lifted) push('heart', "You marked today low", 'Down is data, not destiny. Run the Down Protocol — lift the feeling, then push.', 'Start protocol', 'down');
  else if (lowStreak() >= 3 && !d.rest) push('moon', `${lowStreak()} low days in a row`, restUsedThisWeek() ? 'Rest is part of pressure. Keep today light: one small push, then recover.' : 'Rest is allowed. Take a rest day — it won\'t break your streak (1 per week).', restUsedThisWeek() ? null : 'Take rest day', 'rest');
  if (!y || (!pressed(y) && Object.keys(S.days).length > 1 && !pressed(d))) {
    if (S.onboarded && Object.keys(S.days).some(k => k < key(addDays(n, -1)))) push('flame', 'Yesterday slipped', 'Down is data, not destiny. One check-in today restarts the fire.', null);
  }
  if (h < 12) {
    if (!d.dialogue) push('book', 'Morning: read your dialogue', `Today's pick: "${DIALOGUES[dialogueKeyForToday()].t}". Five minutes, out loud.`, 'Read it', 'dialogue');
    if (!d.moves.some(m => m.t)) push('target', 'Set your 3 pressure moves', d.moves[0].t ? '' : (peek(key(addDays(n, -1)))?.audit?.tomorrow ? `Last night you said you'd press on: "${peek(key(addDays(n, -1))).audit.tomorrow}". It's move #1.` : 'The 3 things that actually move your year.'), 'Set moves', 'tab:morning');
  } else if (h < 18) {
    if (!d.feeling) push('sun', 'Midday check', 'High or low right now? If low, the Down Protocol lifts it.', 'Check in', 'tab:work');
    if (!d.web3.length) push('chain', 'No Web3 move yet today', 'Ship code, post, DM a builder, apply, or help the community. One is enough.', 'Log one', 'tab:work');
  } else {
    if (!d.auditDone) push('moon', 'Bedtime Audit', 'What did you push? 3 good things. What did today make you want? Then your pressure score.', 'Open audit', 'tab:night');
  }
  if (isGymDay(n) && !d.gym && h < 14) push('gym', n.getDay() === 3 ? 'Leg day' : 'Gym day', 'Train first, then work. 2 hours max.', null);
  if (n.getDay() === 0 && !S.weekly[weekId(n)]) push('stats', 'Sunday review', '15 minutes: biggest pushes, where low feelings drove you, top 3 for next week.', 'Review week', 'weekly');
  const last = addDays(n, 1).getDate() === 1;
  if (last && !S.monthly[monthKey(n)]) push('cal', 'Last day of the month', 'Check every target, write the wins, adjust one thing.', 'Monthly review', 'monthly');
  // Applications pace (from 2027)
  if (n >= new Date(2027, 0, 1) && !S.roleLanded) {
    const a = appsInMonth(monthKey(n)); const dom = n.getDate();
    if (a < 4 && dom >= 15) push('target', `${a}/4 applications this month`, `${4 - a} to go with ${new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate() - dom} days left. Send one today.`, 'Log application', 'tab:work');
  }
  // ChainConnect pace
  const cc = latest(S.cc); const p = pace(cc, 300, 1000, '2026-12-13', GOALS_DUE.cc);
  if (n >= new Date(2027, 0, 15) && !p.ahead) push('chain', `ChainConnect behind pace (${cc}/${p.expected})`, `You need about ${p.perMonth} new members a month to hit 1,000 by 30 Sept.`, 'Update count', 'goals');
  // Key dates within 21 days
  for (const [dk, label] of KEY_DATES) {
    const left = daysBetween(n, parse(dk));
    if (left >= 0 && left <= 21) push('cal', left === 0 ? `Today: ${label}` : `${left} day${left === 1 ? '' : 's'} to: ${label}`, fmtDate(dk), null);
  }
  if (n >= new Date(2027, 5, 30) && n < new Date(2027, 6, 7)) push('alert', '"Not in 2027" check', 'Are all 3 goals on track? Only then can a new product or the AI data arm come off the shelf.', 'See goals', 'goals');
  return out;
}

// ---------- Push notifications ----------
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
function uid() { if (!S.uid) { S.uid = Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join(''); save(); } return S.uid; }
function b64ToBytes(b) { const p = '='.repeat((4 - b.length % 4) % 4); const r = atob((b + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(r, c => c.charCodeAt(0)); }
async function enablePush() {
  if (!pushSupported()) { toast(isStandalone() ? 'This phone can\'t receive web push' : 'Add to Home Screen first, then open from there'); return; }
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') { toast('Notifications blocked — allow them in Settings'); return; }
  try {
    const { publicKey } = await (await fetch('api/key')).json();
    const reg = await navigator.serviceWorker.ready;
    const sub = (await reg.pushManager.getSubscription()) || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(publicKey) });
    const r = await fetch('api/subscribe', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: uid(), subscription: sub.toJSON() }) });
    if (!r.ok) throw new Error(r.status);
    S.push = true; save(); syncState(); toast('Notifications on 🔥'); render();
  } catch (e) { toast('Could not turn on notifications'); }
}
async function testPush(slot) {
  const r = await fetch('api/test', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: uid(), slot }) }).catch(() => null);
  toast(r && r.ok ? 'Sent — check your notifications' : 'Test failed — turn notifications on again');
}
function stateSummary() {
  const tk = todayKey(); const d = peek(tk) || blankDay(); const y = peek(key(addDays(now(), -1)));
  return {
    date: tk, streak: streak(), pressed: pressed(d), dialogue: !!d.dialogue, movesDone: d.moves.filter(m => m.d).length,
    firstMove: d.moves[0]?.t || '', nextMove: d.moves[0]?.t || y?.audit?.tomorrow || '', web3: d.web3.length > 0,
    feeling: d.feeling, lifted: !!d.lifted, auditDone: !!d.auditDone, score: d.score, gym: !!d.gym, gymDays: S.gymDays,
    tomorrow: d.audit.tomorrow || '', rest: !!d.rest,
  };
}
let syncT;
function syncSoon() { if (!S.push) return; clearTimeout(syncT); syncT = setTimeout(syncState, 1500); }
function syncState() {
  if (!S.push || !navigator.onLine) return;
  fetch('api/state', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: uid(), state: stateSummary() }), keepalive: true }).catch(() => {});
}

// ---------- Rendering ----------
const $ = s => document.querySelector(s);
const cap = s => s[0].toUpperCase() + s.slice(1);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let tab = 'today';
let sel = todayKey();
let part = (() => { const h = now().getHours(); return h < 12 ? 'morning' : h < 18 ? 'work' : 'night'; })();

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 1800); }

function render() {
  if (!S.onboarded) { $('#nav').classList.add('hidden'); return renderOnboarding(0); }
  $('#nav').classList.remove('hidden');
  renderNav();
  const v = { today: viewToday, streak: viewStreak, goals: viewGoals, words: viewWords, review: viewReview }[tab];
  $('#app').innerHTML = v();
  bind();
}

function renderNav() {
  const b = (id, ic, l) => `<button data-tab="${id}" class="${tab === id ? 'on' : ''}">${I[ic]}<span>${l}</span></button>`;
  $('#nav').innerHTML = b('today', 'home', 'Today') + b('goals', 'goals', 'Goals') +
    `<button class="fab" data-act="quick" aria-label="Quick check-in">${I.plus}</button>` + b('words', 'quote', 'Words') + b('review', 'stats', 'Review');
}

function header(title, sub) {
  const s = streak();
  return `<div class="top"><div><div class="hello">${title}</div><div class="sub">${sub}</div></div>
    <button class="pill" data-tab="streak">${I.flame}<span>${s}</span></button></div>`;
}

function weekStrip() {
  const t = now(); let h = '';
  for (let i = -5; i <= 1; i++) {
    const d = addDays(t, i); const k = key(d); const x = peek(k);
    const cls = ['wd', k === sel ? 'sel' : '', pressed(x) ? (x.rest ? 'rest' : 'done') : '', i > 0 ? 'future' : ''].join(' ');
    h += `<button class="${cls}" ${i > 0 ? 'disabled' : `data-day="${k}"`}>${DOW[d.getDay()]}<b>${d.getDate()}</b><i class="dot"></i></button>`;
  }
  return `<div class="week">${h}</div>`;
}

function habit({ icon, color, name, sub, val, done, act }) {
  return `<button class="habit ${done ? 'done' : ''}" data-act="${act}">
    <span class="hi" style="background:${color}22;color:${color}">${I[icon]}</span>
    <span class="hn"><b>${esc(name)}</b><span>${sub}</span></span>
    ${val ? `<span class="hv" style="--c:${color}">${val}</span>` : `<span class="check">${I.check}</span>`}
  </button>`;
}

function viewToday() {
  const d = day(sel); const n = now(); const isToday = sel === todayKey(); const sd = parse(sel);
  const greet = n.getHours() < 12 ? 'Good morning' : n.getHours() < 18 ? 'Keep pressing' : 'Good evening';
  let h = header(isToday ? `${greet}, ${esc(S.name)}` : fmtDate(sel), isToday ? `${DOW[n.getDay()] === 'We' ? 'Wednesday · leg day' : n.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}` : 'Editing a past day');
  h += weekStrip();
  if (isToday) {
    h += `<div class="card glow"><div class="eyebrow">Pressure card</div><div class="rule">Feel good first. <em>Then push hard.</em></div>
      <p class="mt">${esc(lineOfDay())}</p><p class="mt small muted"><b style="color:#fff">This month:</b> ${esc(monthFocus())}</p></div>`;
    const c = coach().slice(0, 2);
    if (c.length) h += `<div class="card">${c.map(x => `<div class="coach"><span class="ic">${I[x.icon]}</span><div><div class="t">${esc(x.t)}</div>${x.b ? `<div class="b">${esc(x.b)}</div>` : ''}${x.act ? `<button class="act" data-act="${x.fn}">${x.act}</button>` : ''}</div></div>`).join('')}</div>`;
  }
  h += `<div class="seg">${['morning', 'work', 'night'].map(p => `<button data-part="${p}" class="${part === p ? 'on' : ''}">${p[0].toUpperCase() + p.slice(1)}</button>`).join('')}</div>`;
  const movesDone = d.moves.filter(m => m.d).length;
  if (part === 'morning') {
    h += habit({ icon: 'book', color: '#ffb066', name: 'Read my dialogue', sub: DIALOGUES[dialogueKeyForToday()].t, done: d.dialogue, act: 'dialogue' });
    h += `<div class="card"><h3>Top 3 pressure moves</h3><p class="small muted">The 3 things that actually move my year today.</p><div class="mt">` +
      d.moves.map((m, i) => `<div class="moverow ${m.d ? 'done' : ''}"><button class="check" data-move="${i}" aria-label="Done">${I.check}</button><input class="field" data-movet="${i}" value="${esc(m.t)}" placeholder="Move ${i + 1}${i === 0 && yesterdayTomorrow() ? ` — ${esc(yesterdayTomorrow())}` : ''}"></div>`).join('') + `</div></div>`;
    if (isGymDay(sd) || d.gym) h += habit({ icon: 'gym', color: '#ff4f8b', name: sd.getDay() === 3 ? 'Gym — leg day' : 'Gym', sub: 'Train first, then work · 2 hours max', done: d.gym, act: 'gym' });
    else h += habit({ icon: 'gym', color: '#ff4f8b', name: 'Gym (extra session)', sub: `Not a gym day · ${gymThisWeek()}/3 this week`, done: d.gym, act: 'gym' });
  } else if (part === 'work') {
    h += habit({ icon: 'target', color: '#ff7a2e', name: 'Deep work on move #1', sub: esc(d.moves[0].t || 'Before anything else'), done: d.deep, act: 'deep' });
    h += `<div class="card"><h3>One Web3 move</h3><p class="small muted">Tap what you did. "Applied" counts toward 4 applications a month.</p><div class="chips mt">` +
      WEB3_MOVES.map(([k, l]) => `<button class="chip ${d.web3.includes(k) ? 'on' : ''}" data-web3="${k}">${l}</button>`).join('') + `</div></div>`;
    h += `<div class="card"><h3>How do I feel right now?</h3><p class="small muted">Emotions are the dashboard, not the verdict.</p><div class="row2 mt">
      <button class="btn ${d.feeling === 'high' ? 'fire' : 'ghost'}" style="margin:0" data-feel="high">High</button>
      <button class="btn ${d.feeling === 'low' ? 'fire' : 'ghost'}" style="margin:0" data-feel="low">Low</button></div>
      ${d.feeling === 'low' ? `<button class="btn" data-act="down">${d.lifted ? 'Run the Down Protocol again' : 'Run the Down Protocol'}</button>` : ''}</div>`;
    h += habit({ icon: 'alert', color: '#8d8d8d', name: 'Log a rejection', sub: 'Every "no" is an asking', val: `<b>${S.rejections.filter(r => r.d === sel).length}</b><br>today`, act: 'rejection' });
  } else {
    const a = d.audit;
    h += `<div class="card"><h3>Bedtime Audit</h3>
      <label class="label">What did I push today?</label><textarea class="field" rows="2" data-audit="pushed" placeholder="Shipped, sent, showed up…">${esc(a.pushed)}</textarea>
      <label class="label">3 things that felt good</label>${a.good.map((g, i) => `<input class="field" style="margin-bottom:8px" data-good="${i}" value="${esc(g)}" placeholder="${i + 1}.">`).join('')}
      <label class="label">What did today's contrast make me want?</label><textarea class="field" rows="2" data-audit="asked" placeholder="The asking…">${esc(a.asked)}</textarea>
      <label class="label">Tomorrow I'm pressing on…</label><input class="field" data-audit="tomorrow" value="${esc(a.tomorrow)}" placeholder="Becomes tomorrow's move #1">
      <label class="label">Pressure score today</label>
      <div class="score">${Array.from({ length: 10 }, (_, i) => `<button class="${d.score === i + 1 ? 'on' : ''} ${i < 4 ? 'low' : ''}" data-score="${i + 1}">${i + 1}</button>`).join('')}</div>
      <button class="btn fire" data-act="audit">${d.auditDone ? 'Audit saved ✓ — update' : 'Save audit'}</button></div>`;
    const ready = d.moves.some(m => m.d);
    if (!pressed(d)) h += `<p class="small muted" style="text-align:center">A day counts when: ≥1 move done ${ready ? '✓' : ''} · audit saved ${d.auditDone ? '✓' : ''} · score set ${d.score ? '✓' : ''}</p>`;
    if (!d.rest && !pressed(d) && !restUsedThisWeek(sel)) h += `<button class="btn ghost" data-act="rest">Take a rest day (1 per week, keeps the streak)</button>`;
    if (d.rest) h += `<div class="card"><p>Rest day. Rest is part of pressure. Come back tomorrow.</p><button class="btn ghost" data-act="unrest">Undo rest day</button></div>`;
  }
  h += `<p class="small muted" style="text-align:center;margin-top:18px">${movesDone}/3 moves · ${d.web3.length ? 'Web3 move ✓' : 'no Web3 move yet'} · ${d.auditDone ? 'audit ✓' : 'audit pending'}</p>`;
  return h;
}
function yesterdayTomorrow() { return peek(key(addDays(parse(sel), -1)))?.audit?.tomorrow || ''; }

function flameBig() { return I.flame.replace('<svg', '<svg class="flame"'); }
function embers(n = 14) { return `<div class="embers" style="position:absolute;inset:0;pointer-events:none">${Array.from({ length: n }, () => `<i style="left:${Math.random() * 100}%;top:${40 + Math.random() * 50}%;animation-delay:${Math.random() * 4}s"></i>`).join('')}</div>`; }

function weekRow(highlightToday) {
  const t = now(); const mon = addDays(t, -((t.getDay() + 6) % 7)); let h = '';
  for (let i = 0; i < 7; i++) {
    const d = addDays(mon, i); const k = key(d); const p = pressed(peek(k));
    const isT = k === todayKey();
    h += `<div>${'MTWTFSS'[i]}<span class="o ${p ? (isT && highlightToday ? 't' : 'y') : ''}">${p ? I.check : d.getDate()}</span></div>`;
  }
  return `<div class="wkrow">${h}</div>`;
}

function viewStreak() {
  const s = streak(); const best = bestStreak();
  const total = Object.values(S.days).filter(pressed).length;
  const msg = s === 0 ? 'Start the fire today. One check-in is day 1.' : s < 7 ? 'Your pressure streak is growing — and so is your discipline.' : s < 30 ? 'Small reps, every day. The compound effect is real.' : "I'm not chasing success. I'm showing it.";
  let h = header('Streaks', `Best: ${best} day${best === 1 ? '' : 's'}`);
  h += `<div class="streak-hero">${embers(10)}${flameBig()}<div class="n">${s}</div><div class="l">Day${s === 1 ? '' : 's'} streak</div></div>`;
  h += weekRow(false).replace('wkrow', 'wkrow" style="margin:18px auto 0;justify-content:center;max-width:360px');
  h += `<div class="card mt"><div class="coach"><span class="ic">${I.flame}</span><div class="b">${msg} Every day you press is a step closer to your 3 goals.</div></div></div>`;
  h += `<div class="stats3"><div><b>${s}</b><span>Current</span></div><div><b>${best}</b><span>Best</span></div><div><b>${total}</b><span>Days pressed</span></div></div>`;
  const start = new Date(2026, 11, 13); const end = new Date(Math.max(2027, now().getFullYear()), 11, 31);
  h += `<div class="h2">13 Dec 2026 → ${end.getFullYear()} <small>Every square is a day</small></div><div class="card"><div class="year">`;
  for (let d = start; d <= end; d = addDays(d, 1)) h += `<i class="${scoreCls(peek(key(d)))}"></i>`;
  h += `</div></div>`;
  return h;
}
function scoreCls(x) {
  if (!x) return '';
  if (x.rest) return 'rest';
  if (!pressed(x)) return x.score ? 's1' : '';
  return x.score >= 8 ? 's3' : x.score >= 5 ? 's2' : 's1';
}

function goalCard({ n, title, big, of, unit, pct, paceTxt, paceCls, due, extra }) {
  const left = daysBetween(now(), parse(due));
  return `<div class="card goal ${n === 1 ? 'glow' : ''}"><div class="eyebrow">Goal ${n} · ${left >= 0 ? `${left} days left` : 'deadline passed'}</div>
    <h3>${title}</h3><div class="row"><div class="big">${big}<small> ${of ? `/ ${of}` : ''} ${unit}</small></div><span class="muted small">by ${fmtDate(due)}</span></div>
    <div class="bar"><i style="width:${Math.min(100, Math.max(2, pct))}%"></i></div>
    ${paceTxt ? `<div class="pace ${paceCls}">${paceTxt}</div>` : ''}${extra || ''}</div>`;
}
const msRow = (id, label, due, store) => `<button class="ms ${S[store][id] ? 'done' : ''}" data-ms="${store}:${id}"><span class="check">${I.check}</span><span>${label}</span><em>${fmtDate(due)}</em></button>`;

function viewGoals() {
  const n = now(); const mk = monthKey(n);
  let h = header('Goals', 'Three headline goals get my best hours');
  // Goal 1
  const a = appsInMonth(mk); const totalApps = S.apps.length;
  h += goalCard({ n: 1, title: 'Full-time DevRel or Web3 role', big: S.roleLanded ? 'Landed' : a, of: S.roleLanded ? '' : 4, unit: S.roleLanded ? '' : 'applications this month', pct: S.roleLanded ? 100 : a / 4 * 100,
    paceTxt: S.roleLanded ? 'You did it. Now be excellent and tell the story.' : `${totalApps} applications total · ${S.rejections.length} rejections turned into askings`, paceCls: a >= 4 ? 'ok' : '', due: GOALS_DUE.role,
    extra: `<div class="row2 mt"><button class="btn ghost" style="margin:0" data-act="addapp">+ Application</button><button class="btn ghost" style="margin:0" data-act="rejection">+ Rejection</button></div>
      <div class="mt">${ROLE_STEPS.map(r => msRow(r[0], r[1], r[2], 'roleSteps')).join('')}
      ${counterRow('codexPieces', 'Codex content pieces', 12)}${counterRow('ionetPieces', 'io.net DevRel pieces', 24)}${counterRow('talks', 'Talks / Spaces', 6)}
      <button class="ms ${S.roleLanded ? 'done' : ''}" data-act="landed"><span class="check">${I.check}</span><span>Role landed</span></button></div>` });
  // Goal 2
  const users = latest(S.ajo); const p2 = pace(users, 0, 100, '2027-01-01', GOALS_DUE.ajo);
  const pre2027 = n < new Date(2027, 0, 1);
  h += goalCard({ n: 2, title: 'AjoBook on mainnet with 100 real users', big: users, of: 100, unit: 'users', pct: users,
    paceTxt: users >= 100 ? 'Goal hit.' : pre2027 ? 'Users start counting at mainnet. Milestones first.' : `${p2.ahead ? 'On pace' : `Behind pace (expected ~${p2.expected})`} · need ~${p2.perMonth}/month`, paceCls: p2.ahead || pre2027 ? 'ok' : 'bad', due: GOALS_DUE.ajo,
    extra: `<div class="step"><button data-step="ajo:-1">−</button><input class="field" type="number" inputmode="numeric" data-set="ajo" value="${users}"><button data-step="ajo:1">+</button></div>
      <div class="mt">${MILESTONES.map(m => msRow(m[0], m[1], m[2], 'ms')).join('')}${counterRow('hacks', 'Hackathon placements', 3)}</div>` });
  // Goal 3
  const cc = latest(S.cc); const p3 = pace(cc, 300, 1000, '2026-12-13', GOALS_DUE.cc);
  h += goalCard({ n: 3, title: 'ChainConnect NG at 1,000 members', big: cc, of: '1,000', unit: 'members', pct: cc / 10,
    paceTxt: cc >= 1000 ? 'Goal hit.' : `${p3.ahead ? 'On pace' : `Behind pace (expected ~${p3.expected})`} · need ~${p3.perMonth} new members/month`, paceCls: p3.ahead ? 'ok' : 'bad', due: GOALS_DUE.cc,
    extra: `<div class="step"><button data-step="cc:-10">−</button><input class="field" type="number" inputmode="numeric" data-set="cc" value="${cc}"><button data-step="cc:10">+</button></div>
      <div class="mt">${counterRow('events', 'Events in Port Harcourt (1 a quarter)', 4)}${counterRow('grants', 'Paid grants / partnerships', 2)}</div>` });
  // Habits
  const audits = Object.keys(S.days).filter(k => k.startsWith(mk) && S.days[k].auditDone).length;
  h += `<div class="h2">Non-negotiable habits</div><div class="card">
    ${habit({ icon: 'gym', color: '#ff4f8b', name: 'Gym this week', sub: `Days: ${S.gymDays.map(x => DOW[x]).join(', ')} · legs on Wed`, val: `<b>${gymThisWeek()}</b>/3`, act: 'gymdays' })}
    ${habit({ icon: 'moon', color: '#3d8bff', name: 'Bedtime Audits this month', sub: 'Every night', val: `<b>${audits}</b>/${n.getDate()}`, act: 'tab-today-night' })}
    </div>`;
  h += `<div class="h2">Keep running</div><div class="card"><p>Humyn Labs: run every task smoothly; ops playbook by Q3.<br>X: post daily, 1 thread a week.</p></div>`;
  const unlocked = n >= new Date(2027, 5, 30);
  h += `<div class="h2">Not in 2027 <small>${unlocked ? 'Check: are all 3 on track?' : 'Locked until 30 June'}</small></div><div class="card ${unlocked ? '' : 'lock'}"><p>A new product (gift card P2P, OjaSense or a new idea)<br>ChainConnect's AI / training-data arm<br>The faceless channel</p></div>`;
  h += `<div class="h2">Key dates</div><div class="card">${KEY_DATES.map(([d, l]) => { const left = daysBetween(n, parse(d)); return `<div class="ms" style="cursor:default"><span>${l}</span><em>${left >= 0 ? `${fmtDate(d)} · ${left}d` : 'passed'}</em></div>`; }).join('')}</div>`;
  return h;
}
const counterRow = (k, label, target) => `<div class="ms" style="cursor:default"><span style="flex:1;${(S[k] || 0) >= target ? 'color:var(--muted);text-decoration:line-through' : ''}">${label}</span><button class="chip" data-count="${k}:-1">−</button><b style="min-width:44px;text-align:center">${S[k] || 0}/${target}</b><button class="chip" data-count="${k}:1">+</button></div>`;

let wordsPick = null;
function viewWords() {
  const k = wordsPick || dialogueKeyForToday();
  let h = header('Words', 'To keep me going');
  h += `<div class="card glow"><div class="eyebrow">Today's line</div><div class="rule">${esc(lineOfDay())}</div></div>`;
  h += `<div class="h2">Self-dialogues <small>Read slowly, out loud</small></div><div class="chips" style="margin-bottom:12px">${Object.entries(DIALOGUES).map(([id, x]) => `<button class="chip ${id === k ? 'on' : ''}" data-pick="${id}">${cap(x.t.replace(/^When /, '').replace(/^For /, ''))}</button>`).join('')}</div>`;
  h += `<div class="card"><h3>${DIALOGUES[k].t}</h3><p class="quote mt">${DIALOGUES[k].b}</p>${sel === todayKey() && !day(todayKey()).dialogue ? `<button class="btn fire" data-act="readdone">I read it</button>` : ''}</div>`;
  h += `<div class="h2">Quick pressure lines</div><div class="card"><ul class="clean lines">${LINES.map(l => `<li>${esc(l)}</li>`).join('')}</ul></div>`;
  h += `<div class="h2">The six beliefs</div><div class="card"><ol class="beliefs">${BELIEFS.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ol></div>`;
  h += `<div class="h2">My 2026 wins</div><div class="card"><p class="small muted" style="margin-bottom:10px">Proof I'm already a success.</p><ul class="clean lines">${WINS_2026.map(l => `<li style="font-size:15px">${esc(l)}</li>`).join('')}</ul></div>`;
  return h;
}

let calMonth = monthKey(now());
function viewReview() {
  const n = now(); const [cy, cm] = calMonth.split('-').map(Number);
  const mk = calMonth; const ks = Object.keys(S.days).filter(k => k.startsWith(mk));
  const pressedN = ks.filter(k => pressed(S.days[k])).length;
  const scores = ks.map(k => S.days[k].score).filter(x => x != null);
  const avg = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : '–';
  const gyms = ks.filter(k => S.days[k].gym).length;
  let h = header('Review', 'Read numbers, not guesses');
  h += `<div class="h2">Monthly review <small>${MONTHS[cm - 1]} ${cy}</small></div>
    <div class="tiles"><div class="tile"><b>${pressedN}</b><span>Days pressed</span></div><div class="tile"><b>${avg}</b><span>Avg pressure score</span></div>
    <div class="tile"><b>${appsInMonth(mk)}</b><span>Applications</span></div><div class="tile"><b>${gyms}</b><span>Gym sessions</span></div></div>`;
  // calendar
  const first = new Date(cy, cm - 1, 1); const off = (first.getDay() + 6) % 7; const dim = new Date(cy, cm, 0).getDate();
  h += `<div class="card mt"><div class="top" style="margin:0 0 12px"><button data-cal="-1" class="chip">←</button><b>${MONTHS[cm - 1]} ${cy}</b><button data-cal="1" class="chip">→</button></div><div class="cal">${'MTWTFSS'.split('').map(x => `<div class="dh">${x}</div>`).join('')}${'<div></div>'.repeat(off)}`;
  for (let i = 1; i <= dim; i++) { const k = `${mk}-${pad(i)}`; h += `<div class="c ${scoreCls(peek(k))} ${k === todayKey() ? 'today' : ''}">${i}</div>`; }
  h += `</div><p class="small muted mt">Brighter = higher pressure score. Blue = rest day.</p></div>`;
  // Weekly
  const wid = weekId(n); const W = S.weekly[wid] || {};
  h += `<div class="h2">Sunday review <small>${n.getDay() === 0 ? 'Today' : 'Any day this week'}</small></div><div class="card">
    ${[['pushes', 'What were my 3 biggest pushes this week?'], ['low', 'Where did I let low feelings drive my actions?'], ['contrast', 'What contrast did I meet, and what did it make me want?'], ['next', 'Top 3 pressure moves for next week']].map(([k, q]) => `<label class="label">${q}</label><textarea class="field" rows="2" data-weekly="${k}">${esc(W[k] || '')}</textarea>`).join('')}
    <button class="btn fire" data-act="saveweekly">${S.weekly[wid]?.saved ? 'Saved ✓ — update' : 'Save week'}</button></div>`;
  // Monthly
  const M = S.monthly[monthKey(n)] || {};
  h += `<div class="h2">Month-end review</div><div class="card">
    ${[['targets', 'Each of the 3 goals: on track, ahead, behind?'], ['wins', 'The wins, big and small'], ['adjust', 'One thing I adjust next month']].map(([k, q]) => `<label class="label">${q}</label><textarea class="field" rows="2" data-monthly="${k}">${esc(M[k] || '')}</textarea>`).join('')}
    <label class="label">Accountability: I share this with…</label><input class="field" data-acc value="${esc(S.accountability)}" placeholder="Name">
    <button class="btn fire" data-act="savemonthly">${M.saved ? 'Saved ✓ — update' : 'Save month'}</button>
    ${S.accountability && M.saved ? `<button class="btn" data-act="sharemonth">Share with ${esc(S.accountability)}</button>` : ''}</div>`;
  if (n < new Date(2027, 1, 1)) h += `<div class="h2">Before 1 January</div><div class="card">${PREP.map(p => `<button class="ms ${S.prep[p[0]] ? 'done' : ''}" data-ms="prep:${p[0]}"><span class="check">${I.check}</span><span>${p[1]}</span></button>`).join('')}</div>`;
  h += `<div class="h2">Notifications <small>${S.push ? 'On' : 'Off'}</small></div><div class="card">
    <p>${S.push ? 'Morning (~6:45), midday (~1pm) and night (~8:30pm) nudges. They skip what you\'ve already done.' : isStandalone() ? 'Get smart nudges morning, midday and night.' : 'On iPhone, notifications only work after you add this app to your Home Screen and open it from there.'}</p>
    ${S.push ? `<div class="chips mt">${['morning', 'midday', 'night'].map(x => `<button class="chip" data-testpush="${x}">Test ${x}</button>`).join('')}</div><button class="btn ghost" data-act="push">Re-connect this phone</button>` : `<button class="btn fire" data-act="push">Turn on notifications</button>`}</div>`;
  h += `<div class="h2">Settings & backup</div><div class="card">
    <label class="label">Name</label><input class="field" data-name value="${esc(S.name)}">
    <p class="small muted mt">Your data lives on this phone only. Export a backup now and then.</p>
    <div class="row2"><button class="btn ghost" data-act="export">Export</button><button class="btn ghost" data-act="import">Import</button></div>
    <button class="btn ghost" data-act="reset" style="color:#ff7a7a">Reset everything</button></div>`;
  return h;
}

// ---------- Overlays ----------
function openOverlay(html, full) {
  const o = $('#overlay');
  o.innerHTML = full ? html : `<div class="sheet-bg" data-close></div><div class="sheet"><div class="grab"></div>${html}</div>`;
  o.classList.add('open'); bindOverlay();
}
function closeOverlay() { $('#overlay').classList.remove('open'); $('#overlay').innerHTML = ''; }

function renderOnboarding(step) {
  const steps = [
    `<div class="onb"><h1>Imagine 365 straight days of pressure.</h1><p class="muted">The compound effect is real.</p>
      <svg class="curve" viewBox="0 0 300 220" fill="none"><text x="6" y="14" fill="#ccc" font-size="11" font-family="Outfit">Success</text>
      <path d="M20 22v170M20 192h260" stroke="#fff" stroke-width="1.2"/><path d="M80 30v162M170 30v162M260 30v162M20 192h260" stroke="#777" stroke-dasharray="4 5"/>
      <path d="M20 190C120 188 200 160 262 40" stroke="#fff" stroke-width="2.2"/><circle cx="262" cy="40" r="6" fill="#fff"/>
      ${['Day 1', 'Day 30', 'Day 180', 'Day 365'].map((t, i) => `<text x="${[8, 66, 152, 238][i]}" y="212" fill="#bbb" font-size="10" font-family="Outfit">${t}</text>`).join('')}</svg></div>`,
    `<div class="onb"><h1>Feel good first.<br><span style="color:var(--fire2)">Then push hard.</span></h1><p class="muted">Pressure isn't stress. It's focus, feeling, standards and consistency — run with intensity.</p>
      <div class="card mt"><div class="eyebrow">My 3 for 2027</div><ol class="beliefs"><li><b>Full-time DevRel or Web3 role</b> by 30 June</li><li><b>AjoBook on mainnet, 100 users</b> by 30 Sept</li><li><b>ChainConnect NG at 1,000</b> by 30 Sept</li></ol></div></div>`,
    `<div class="onb"><h1>How a day counts</h1><p class="muted">Check in every day. A day is pressed when you finish at least 1 pressure move, save your Bedtime Audit and set your score.</p>
      <div class="card mt"><p>Feeling low? The Down Protocol lifts you first.<br><br>Truly drained? 1 rest day a week keeps your streak alive.<br><br>Add this app to your Home Screen: Share → Add to Home Screen.</p></div></div>`,
  ];
  openOverlay(`<div class="full"><div class="full-inner"><div class="progress"><i style="width:${(step + 1) / steps.length * 100}%"></i></div>${steps[step]}<div style="flex:1"></div>
    <button class="btn" data-onb="${step}">${step === steps.length - 1 ? 'Start pressing' : 'Continue'} ›</button></div></div>`, true);
}

function openDialogue(k) {
  k = k || dialogueKeyForToday();
  openOverlay(`<div class="eyebrow">Self-dialogue</div><h2>${DIALOGUES[k].t}</h2><p class="quote mt">${DIALOGUES[k].b}</p>
    <div class="chips mt">${Object.entries(DIALOGUES).map(([id, x]) => `<button class="chip ${id === k ? 'on' : ''}" data-dlg="${id}">${cap(x.t.replace(/^When /, '').replace(/^For /, ''))}</button>`).join('')}</div>
    <button class="btn fire" data-act="readdone">I read it out loud</button>`);
}

let downStep = 0, downName = '';
function openDown() {
  const [t, b] = DOWN_STEPS[downStep]; const last = downStep === DOWN_STEPS.length - 1;
  let extra = '';
  if (downStep === 0) extra = `<input class="field mt" data-downname value="${esc(downName)}" placeholder="I'm feeling…">`;
  if (downStep === 3) { const k = lowStreak() >= 2 ? 'tired' : 'behind'; extra = `<div class="card mt"><h3>${DIALOGUES[k].t}</h3><p class="quote">${DIALOGUES[k].b}</p></div>`; }
  if (downStep === 4) extra = `<input class="field mt" data-downpush placeholder="My one small push (added to today's moves)">`;
  if (last) extra = `<div class="row2 mt">${restUsedThisWeek() ? '' : '<button class="btn ghost" style="margin:0" data-act="rest">Rest day</button>'}<button class="btn fire" style="margin:0" data-act="lifted">I feel better — push</button></div>`;
  openOverlay(`<div class="eyebrow">Down Protocol · ${downStep + 1}/6</div><div class="progress" style="margin:6px 0 18px"><i style="width:${(downStep + 1) / 6 * 100}%;background:var(--fire)"></i></div>
    <h2>${t}</h2><p class="quote">${b}</p>${extra}
    ${last ? '' : `<button class="btn fire" data-act="downnext">Next</button>`}
    ${downStep > 0 ? `<button class="btn ghost" data-act="downback">Back</button>` : ''}`);
}

function celebrate() {
  const s = streak();
  openOverlay(`<div class="celebrate"><div class="beam l"></div><div class="beam r"></div>${embers(18)}
    ${I.flame.replace('<svg', '<svg style="width:54px;height:54px;filter:drop-shadow(0 0 16px #ff4d1f)"')}
    <div class="num">${s}</div><div class="lbl">${s === 1 ? 'New streak' : 'Day streak'}</div>
    <div class="msg">${s === 1 ? 'Day 1. The fire is lit.' : s % 7 === 0 ? `${s / 7} week${s > 7 ? 's' : ''} of pressure. Small reps, every day.` : esc(lineOfDay())}</div>
    ${weekRow(true)}<div style="height:24px"></div><button class="btn" style="max-width:360px" data-close>Continue ›</button></div>`, true);
}

function quickSheet() {
  const d = day(todayKey());
  openOverlay(`<h2>Quick check-in</h2><p class="muted small">Tap what's true right now.</p>
    ${habit({ icon: 'book', color: '#ffb066', name: 'Read my dialogue', sub: 'Morning', done: d.dialogue, act: 'q-dialogue' })}
    ${habit({ icon: 'gym', color: '#ff4f8b', name: 'Gym done', sub: `${gymThisWeek()}/3 this week`, done: d.gym, act: 'q-gym' })}
    ${habit({ icon: 'chain', color: '#3d8bff', name: 'Web3 move', sub: d.web3.length ? d.web3.map(x => WEB3_MOVES.find(w => w[0] === x)[1]).join(', ') : 'None yet', done: d.web3.length > 0, act: 'q-web3' })}
    ${habit({ icon: 'target', color: '#ff7a2e', name: 'Log an application', sub: `${appsInMonth(monthKey(now()))}/4 this month`, val: '<b>+1</b>', act: 'addapp' })}
    <div class="row2 mt"><button class="btn ghost" style="margin:0" data-feel-q="high">Feeling high</button><button class="btn ghost" style="margin:0" data-feel-q="low">Feeling low</button></div>
    <button class="btn fire" data-act="q-audit">Open Bedtime Audit</button>`);
}

// ---------- Actions ----------
function afterChange(k = sel) {
  save();
  if (pressed(peek(k)) && k === todayKey() && !S.celebrated[k]) { S.celebrated[k] = true; save(); setTimeout(celebrate, 250); }
}
function act(a, el) {
  const d = day(); const tk = todayKey();
  switch (a) {
    case 'dialogue': return openDialogue();
    case 'readdone': day(tk).dialogue = true; afterChange(tk); closeOverlay(); toast('Dialogue read ✓'); break;
    case 'gym': d.gym = !d.gym; afterChange(); break;
    case 'deep': d.deep = !d.deep; afterChange(); break;
    case 'down': downStep = 0; return openDown();
    case 'downnext':
      if (downStep === 4) { const v = ($('[data-downpush]') || {}).value; if (v) { const td = day(tk); const i = td.moves.findIndex(m => !m.t); if (i >= 0) td.moves[i].t = v; else td.moves.push({ t: v, d: false }); save(); } }
      downStep++; return openDown();
    case 'downback': downStep--; return openDown();
    case 'lifted': { const td = day(tk); td.lifted = true; td.feeling = 'high'; save(); closeOverlay(); toast('Lifted. Now push.'); break; }
    case 'rest':
      if (restUsedThisWeek(sel)) { toast('Rest day already used this week'); break; }
      day(sel).rest = true; afterChange(sel); closeOverlay(); toast('Rest day. Come back tomorrow.'); break;
    case 'unrest': d.rest = false; save(); break;
    case 'audit': {
      if (d.score == null) { toast('Set your pressure score first'); return; }
      d.auditDone = true;
      if (d.audit.tomorrow) { const nk = key(addDays(parse(sel), 1)); const nd = day(nk); if (!nd.moves[0].t) nd.moves[0].t = d.audit.tomorrow; }
      afterChange(); toast(d.score <= 4 ? 'Saved. Down is data, not destiny.' : 'Audit saved ✓'); break;
    }
    case 'rejection': S.rejections.push({ d: tk }); save(); render(); return openDialogue('rejection');
    case 'addapp': S.apps.push({ d: tk }); { const td = day(tk); if (!td.web3.includes('apply')) td.web3.push('apply'); } save(); toast(`Application logged · ${appsInMonth(monthKey(now()))}/4 this month`); if ($('#overlay').classList.contains('open')) quickSheet(); break;
    case 'landed': S.roleLanded = !S.roleLanded; save(); if (S.roleLanded) toast('GOAL 1 DONE. 🔥'); break;
    case 'prep': tab = 'review'; break;
    case 'weekly': tab = 'review'; render(); setTimeout(() => $('[data-weekly]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50); return;
    case 'monthly': tab = 'review'; render(); setTimeout(() => $('[data-monthly]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50); return;
    case 'goals': tab = 'goals'; break;
    case 'saveweekly': { const w = weekId(now()); S.weekly[w] = S.weekly[w] || {}; document.querySelectorAll('[data-weekly]').forEach(t => S.weekly[w][t.dataset.weekly] = t.value); S.weekly[w].saved = true; save(); toast('Week saved ✓'); break; }
    case 'savemonthly': { const m = monthKey(now()); S.monthly[m] = S.monthly[m] || {}; document.querySelectorAll('[data-monthly]').forEach(t => S.monthly[m][t.dataset.monthly] = t.value); S.monthly[m].saved = true; save(); toast('Month saved ✓'); break; }
    case 'sharemonth': {
      const M = S.monthly[monthKey(now())]; const txt = `My ${MONTHS[now().getMonth()]} pressure review\n\nGoals: ${M.targets}\n\nWins: ${M.wins}\n\nAdjusting: ${M.adjust}`;
      if (navigator.share) navigator.share({ text: txt }).catch(() => {}); else navigator.clipboard?.writeText(txt).then(() => toast('Copied'));
      return;
    }
    case 'gymdays': {
      openOverlay(`<h2>Gym days</h2><p class="muted small">Pick your 3 training days.</p><div class="chips mt">${[1, 2, 3, 4, 5, 6, 0].map(x => `<button class="chip ${S.gymDays.includes(x) ? 'on' : ''}" data-gymday="${x}">${DOW[x]}</button>`).join('')}</div><button class="btn fire" data-close>Done</button>`);
      return;
    }
    case 'tab-today-night': tab = 'today'; part = 'night'; sel = tk; break;
    case 'quick': return quickSheet();
    case 'push': enablePush(); return;
    case 'q-dialogue': closeOverlay(); return openDialogue();
    case 'q-gym': day(tk).gym = !day(tk).gym; afterChange(tk); quickSheet(); break;
    case 'q-web3': closeOverlay(); tab = 'today'; sel = tk; part = 'work'; break;
    case 'q-audit': closeOverlay(); tab = 'today'; sel = tk; part = 'night'; break;
    case 'export': {
      const blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      const f = new File([blob], `pressure-2027-backup-${tk}.json`, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).catch(() => {});
      else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = f.name; a.click(); }
      return;
    }
    case 'import': {
      const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json,.json';
      inp.onchange = () => { const r = new FileReader(); r.onload = () => { try { S = Object.assign(defaults(), JSON.parse(r.result)); save(); render(); toast('Backup restored ✓'); } catch { toast('That file is not a backup'); } }; r.readAsText(inp.files[0]); };
      inp.click(); return;
    }
    case 'reset': if (confirm('Delete all check-ins and goals on this phone? This cannot be undone.')) { localStorage.removeItem(STORE); S = defaults(); } break;
  }
  render();
}

function bind() {
  const app = document.body;
  app.onclick = e => {
    const t = e.target.closest('button'); if (!t || t.closest('#overlay')) return;
    const ds = t.dataset;
    if (ds.tab) { tab = ds.tab; if (tab === 'today') sel = todayKey(); render(); window.scrollTo(0, 0); return; }
    if (ds.act) return act(ds.act, t);
    if (ds.day) { sel = ds.day; render(); return; }
    if (ds.part) { part = ds.part; render(); return; }
    if (ds.move) { const m = day().moves[+ds.move]; if (!m.t) { toast('Write the move first'); return; } m.d = !m.d; afterChange(); render(); return; }
    if (ds.web3) { const d = day(); const i = d.web3.indexOf(ds.web3); if (i >= 0) d.web3.splice(i, 1); else { d.web3.push(ds.web3); if (ds.web3 === 'apply') S.apps.push({ d: sel }); } afterChange(); render(); return; }
    if (ds.feel) { const d = day(); d.feeling = ds.feel; if (ds.feel === 'low') d.lifted = false; save(); render(); if (ds.feel === 'low') { downStep = 0; openDown(); } return; }
    if (ds.score) { day().score = +ds.score; save(); render(); return; }
    if (ds.pick) { wordsPick = ds.pick; render(); return; }
    if (ds.ms) { const [store, id] = ds.ms.split(':'); S[store][id] = !S[store][id]; save(); render(); return; }
    if (ds.count) { const [k, n] = ds.count.split(':'); S[k] = Math.max(0, (S[k] || 0) + +n); save(); render(); return; }
    if (ds.step) { const [k, n] = ds.step.split(':'); setMetric(k, Math.max(0, latest(S[k]) + +n)); render(); return; }
    if (ds.testpush) { testPush(ds.testpush); return; }
    if (ds.cal) { const [y, m] = calMonth.split('-').map(Number); calMonth = monthKey(new Date(y, m - 1 + +ds.cal, 1)); render(); return; }
  };
  app.oninput = e => {
    const t = e.target; if (t.closest('#overlay')) return; const ds = t.dataset; const d = day();
    if (ds.movet !== undefined) { d.moves[+ds.movet].t = t.value; save(); }
    else if (ds.audit) { d.audit[ds.audit] = t.value; save(); }
    else if (ds.good !== undefined) { d.audit.good[+ds.good] = t.value; save(); }
    else if (ds.acc !== undefined) { S.accountability = t.value; save(); }
    else if (ds.name !== undefined) { S.name = t.value || 'Favour'; save(); }
  };
  app.onchange = e => { const t = e.target; if (t.dataset.set) { setMetric(t.dataset.set, Math.max(0, +t.value || 0)); render(); } };
}
function setMetric(k, n) {
  const arr = S[k]; const tk = todayKey();
  if (arr.length && arr[arr.length - 1].d === tk) arr[arr.length - 1].n = n; else arr.push({ d: tk, n });
  save();
}
function bindOverlay() {
  const o = $('#overlay');
  o.onclick = e => {
    const t = e.target.closest('[data-close],button'); if (!t) return;
    const ds = t.dataset;
    if (ds.close !== undefined) { closeOverlay(); render(); return; }
    if (ds.onb !== undefined) { const s = +ds.onb; if (s < 2) renderOnboarding(s + 1); else { S.onboarded = true; S.prep.tracker = true; save(); closeOverlay(); render(); } return; }
    if (ds.dlg) return openDialogue(ds.dlg);
    if (ds.gymday) { const x = +ds.gymday; const i = S.gymDays.indexOf(x); if (i >= 0) S.gymDays.splice(i, 1); else S.gymDays.push(x); save(); act('gymdays'); return; }
    if (ds.feelQ) { const d = day(todayKey()); d.feeling = ds.feelQ; save(); if (ds.feelQ === 'low') { d.lifted = false; downStep = 0; openDown(); } else { closeOverlay(); toast('High. Use it — push.'); render(); } return; }
    if (ds.act) return act(ds.act, t);
  };
  o.oninput = e => { if (e.target.dataset.downname !== undefined) downName = e.target.value; };
}

// Refresh when the app comes back to the foreground on a new day.
if (params.get('part')) part = params.get('part');
if (params.get('tab')) tab = params.get('tab');
if (S.push) syncState();
let lastKey = todayKey();
document.addEventListener('visibilitychange', () => { if (document.hidden) { syncState(); return; } if (todayKey() !== lastKey) { lastKey = todayKey(); sel = lastKey; render(); } syncState(); });

render();
})();
