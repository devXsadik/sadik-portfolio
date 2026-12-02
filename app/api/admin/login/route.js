import { NextResponse } from 'next/server';
import { authConfigured, createSession, sessionCookie } from '@/lib/auth';
import { totpEnabled, verifyPassword, verifyTotp } from '@/lib/password';
import { sameOrigin } from '../_util';

export const dynamic = 'force-dynamic';

// Simple in-memory throttling. Each server instance keeps its own counts, which
// is enough to make online guessing slow; add Vercel's firewall for more.
const WINDOW = 15 * 60 * 1000;
const PER_IP = 8;
const GLOBAL = 40;
const failures = new Map();
let globalFailures = [];

const recent = (list, now) => list.filter((t) => now - t < WINDOW);
const json = (body, status = 200) => NextResponse.json(body, { status, headers: { 'cache-control': 'no-store' } });

export async function GET() {
  return json({ configured: authConfigured(), twoFactor: totpEnabled() });
}

export async function POST(req) {
  if (!sameOrigin(req)) return json({ error: 'Bad origin' }, 403);
  if (!authConfigured()) {
    return json({ error: 'The admin isn’t set up yet. Run `npm run studio:setup` and add the values to your environment variables.' }, 503);
  }

  const ip = req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const now = Date.now();
  const mine = recent(failures.get(ip) || [], now);
  globalFailures = recent(globalFailures, now);
  if (mine.length >= PER_IP || globalFailures.length >= GLOBAL) {
    return json({ error: 'Too many failed attempts. Try again in 15 minutes.' }, 429);
  }

  const { password, code } = await req.json().catch(() => ({}));
  const passwordOk = await verifyPassword(password);
  const codeOk = passwordOk && verifyTotp(String(code ?? ''));

  if (!passwordOk || !codeOk) {
    mine.push(now);
    failures.set(ip, mine);
    globalFailures.push(now);
    // Slow every failure down a little more than the last.
    await new Promise((r) => setTimeout(r, 300 + mine.length * 250));
    const message = passwordOk && totpEnabled() ? 'That code didn’t work. Use the newest code from your app.' : 'Wrong password.';
    return json({ error: message, attemptsLeft: Math.max(0, PER_IP - mine.length) }, 401);
  }

  failures.delete(ip);
  const res = json({ ok: true });
  res.cookies.set(sessionCookie(await createSession()));
  return res;
}
