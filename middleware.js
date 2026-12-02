import { NextResponse } from 'next/server';
import { COOKIE, readSession } from '@/lib/auth';
import { adminCsp } from '@/lib/csp';

const OPEN = new Set(['/admin/login', '/api/admin/login']);

export async function middleware(req) {
  const { pathname } = req.nextUrl;
  const isApi = pathname.startsWith('/api/');

  if (!OPEN.has(pathname)) {
    const session = await readSession(req.cookies.get(COOKIE)?.value);
    if (!session) {
      if (isApi) return NextResponse.json({ error: 'Not signed in' }, { status: 401 });
      const url = req.nextUrl.clone();
      url.pathname = '/admin/login';
      url.search = pathname === '/admin' ? '' : `?next=${encodeURIComponent(pathname)}`;
      return NextResponse.redirect(url);
    }
  }

  if (isApi) {
    const res = NextResponse.next();
    res.headers.set('cache-control', 'no-store');
    return res;
  }

  // Strict, per-request CSP for the admin pages. Next.js reads the nonce from
  // this request header and attaches it to every script it renders.
  const nonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
  const csp = await adminCsp(nonce);
  const headers = new Headers(req.headers);
  headers.set('x-nonce', nonce);
  headers.set('content-security-policy', csp);
  const res = NextResponse.next({ request: { headers } });
  res.headers.set('content-security-policy', csp);
  res.headers.set('cache-control', 'no-store');
  return res;
}

export const config = { matcher: ['/admin', '/admin/:path*', '/api/admin/:path*'] };
