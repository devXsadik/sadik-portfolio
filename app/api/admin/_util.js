import { NextResponse } from 'next/server';
import { COLLECTIONS } from '@/lib/admin-content';

export const ok = (data = { ok: true }) => NextResponse.json(data, { headers: { 'cache-control': 'no-store' } });
export const fail = (e, status = 400) =>
  NextResponse.json({ error: e instanceof Error ? e.message : String(e) }, { status, headers: { 'cache-control': 'no-store' } });

export function checkCollection(c) {
  if (!Object.hasOwn(COLLECTIONS, c)) throw Object.assign(new Error('Unknown collection'), { status: 404 });
}

// CSRF defence in depth (the session cookie is already SameSite=Strict):
// writes must come from this site's own pages.
export function sameOrigin(req) {
  const origin = req.headers.get('origin');
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
  if (!origin) return req.headers.get('sec-fetch-site') !== 'cross-site';
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
