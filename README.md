# Pressure 2027

My daily check-in app for 2027, the Year of Pressure. **Feel good first. Then push hard.**

It's an installable web app (PWA). Open it in Safari on iPhone → Share → **Add to Home Screen**.

- **Today:** morning dialogue, top 3 pressure moves, gym, Web3 move, midday feeling check, Bedtime Audit, and a 1–10 pressure score
- **Coach:** smart nudges based on time of day, weekday, low streaks, pace toward goals and key dates
- **Down Protocol:** a 6-step flow for low moments, with 1 rest day a week that keeps the streak
- **Streaks:** a day counts when ≥1 move is done, the audit is saved and the score is set
- **Goals:** DevRel role, AjoBook 100 users, ChainConnect 1,000 members, with pace math
- **Words and Review:** self-dialogues, quick lines, monthly tiles, a calendar, weekly/monthly reviews, and backup export/import

Check-in data stays on the device (localStorage). Plain HTML/CSS/JS, no build step.

## Notifications

Turn them on in **Review → Notifications** (on iPhone, only after Add to Home Screen). Vercel Cron calls `/api/notify` three times a day (≈6:45, 13:00 and 20:30 Lagos time). Each nudge reads a small summary of the day that the app syncs (`/api/state`), so it skips what's already done. Push keys and subscriptions live in a private Vercel Blob store.
