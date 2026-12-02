import { NextResponse } from 'next/server';

// Delivers contact-form messages to Telegram from the server, so the bot token
// never reaches the browser. Returns 503 when delivery isn't configured; the
// form then opens the visitor's mail app instead.
const hits = new Map();

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v, max) => String(v ?? '').trim().slice(0, max);
const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function POST(req) {
  let data;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
  if (data.website) return NextResponse.json({ ok: true }); // honeypot

  const name = clean(data.name, 120);
  const email = clean(data.email, 200);
  const message = clean(data.message, 4000);
  const topic = clean(data.topic, 60);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    return NextResponse.json({ error: 'Please fill in your name, a valid email and a message.' }, { status: 422 });
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (limited(ip)) return NextResponse.json({ error: 'Too many messages. Try again later.' }, { status: 429 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return NextResponse.json({ error: 'Delivery not configured' }, { status: 503 });

  const text = [
    `<b>New message · ${escapeHtml(topic || 'Contact')}</b>`,
    `<b>From:</b> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;`,
    '',
    escapeHtml(message),
  ].join('\n');

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ chat_id: chat, text, parse_mode: 'HTML', disable_web_page_preview: true }),
  });
  if (!res.ok) return NextResponse.json({ error: 'Could not deliver message' }, { status: 502 });
  return NextResponse.json({ ok: true });
}
