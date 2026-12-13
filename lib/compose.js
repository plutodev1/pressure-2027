// Picks the right nudge for a time slot from the day's synced state. Times are Lagos (UTC+1).
const LINES = [
  'Feel good first. Then push.', 'Every "no" is an asking. The answer is already on its way.',
  "I don't grind. I press.", 'Small reps, every day.', "I'm not chasing success. I'm showing it.",
  'Down is data, not destiny.', 'One more push from a better place.', '2027: pressure in everything I do.',
];

export function lagosNow() {
  const d = new Date(Date.now() + 60 * 60 * 1000); // UTC+1, no DST
  const key = d.toISOString().slice(0, 10);
  return { key, dow: d.getUTCDay(), date: d.getUTCDate(), month: d.getUTCMonth(), year: d.getUTCFullYear() };
}

export function compose(slot, state) {
  const t = lagosNow();
  const s = state && state.date === t.key ? state : { date: t.key, streak: state?.pressed ? state.streak || 0 : 0, nextMove: state?.date && state.tomorrow ? state.tomorrow : '' };
  const streak = s.streak || 0;
  const line = LINES[(t.date + t.month * 31) % LINES.length];
  const fire = streak > 0 ? `Day ${streak} 🔥 ` : '';
  const gymDay = (s.gymDays || [1, 3, 5]).includes(t.dow);

  if (slot === 'morning') {
    const bits = [];
    if (gymDay) bits.push(t.dow === 3 ? 'Leg day — train first.' : 'Gym day — train first.');
    if (s.nextMove) bits.push(`Move #1: ${s.nextMove}.`);
    bits.push('Read your dialogue, set your 3 moves.');
    return { title: `${fire}Good morning, Favour`, body: `${line} ${bits.join(' ')}`, tag: 'morning', url: './?part=morning' };
  }
  if (slot === 'midday') {
    if (s.pressed) return { title: 'You already pressed today 🔥', body: 'Keep the momentum. One more push from a better place.', tag: 'midday', url: './' };
    if (!s.web3) return { title: 'No Web3 move yet', body: 'Ship code, post, DM a builder, apply, or help the community. One is enough.', tag: 'midday', url: './?part=work' };
    if (!s.feeling) return { title: 'Midday check', body: 'High or low right now? If low, the Down Protocol lifts you first.', tag: 'midday', url: './?part=work' };
    if (s.feeling === 'low' && !s.lifted) return { title: 'Lift the feeling, then push', body: 'Down is data, not destiny. Open the Down Protocol.', tag: 'midday', url: './?part=work' };
    return { title: `${s.movesDone || 0}/3 moves done`, body: s.firstMove ? `Deep work on: ${s.firstMove}` : 'Keep pressing.', tag: 'midday', url: './?part=morning' };
  }
  // night
  if (s.pressed) return { title: `${fire}Day locked in`, body: t.dow === 0 ? 'Sunday: 15 minutes for your weekly review, then rest.' : 'You pressed today. Rest well — tomorrow we go again.', tag: 'night', url: t.dow === 0 ? './?tab=review' : './' };
  const need = [];
  if (!s.movesDone) need.push('finish 1 move');
  if (!s.auditDone) need.push('save your Bedtime Audit');
  if (!s.score) need.push('set your score');
  return {
    title: streak > 0 ? `Protect your ${streak}-day streak` : 'Bedtime Audit',
    body: `To count today: ${need.join(', ') || 'check in'}. What did you push? 3 good things.`,
    tag: 'night', url: './?part=night',
  };
}
