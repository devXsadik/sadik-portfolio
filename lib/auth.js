// Admin sessions, built on the Web Crypto API so the same code runs in the
// edge middleware and in Node route handlers.
//
// A session is an AES-256-GCM encrypted, authenticated token. The browser
// only ever sees ciphertext: it can't read the expiry, can't forge a token,
// and any tampering makes decryption fail. The key is derived from
// ADMIN_SECRET with HKDF-SHA256, so rotating that secret signs every device
// out at once.
export const SESSION_HOURS = 12;
export const MAX_AGE = SESSION_HOURS * 60 * 60;
const PROD = process.env.NODE_ENV === 'production';
// "__Host-" cookies must be Secure, host-only and path=/; browsers enforce it.
export const COOKIE = PROD ? '__Host-studio_session' : 'studio_session';

const enc = new TextEncoder();
const dec = new TextDecoder();

const b64url = (buf) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64url = (s) => {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};

function rootSecret() {
  const s = process.env.ADMIN_SECRET;
  if (s && s.length >= 32) return s;
  // Local development fallback so the panel works out of the box.
  if (!PROD) return `dev-only:${process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD_HASH || 'studio'}`;
  return null;
}

let keyPromise = null;
let keyFor = null;
function sessionKey() {
  const secret = rootSecret();
  if (!secret) return null;
  if (keyPromise && keyFor === secret) return keyPromise;
  keyFor = secret;
  keyPromise = crypto.subtle
    .importKey('raw', enc.encode(secret), 'HKDF', false, ['deriveKey'])
    .then((ikm) =>
      crypto.subtle.deriveKey(
        { name: 'HKDF', hash: 'SHA-256', salt: enc.encode('studio.session.v1'), info: enc.encode('aes-256-gcm') },
        ikm,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      )
    );
  return keyPromise;
}

export function authConfigured() {
  return Boolean((process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD) && rootSecret());
}

export async function createSession() {
  const key = await sessionKey();
  if (!key) throw new Error('ADMIN_SECRET is missing or shorter than 32 characters.');
  const now = Math.floor(Date.now() / 1000);
  const payload = { v: 1, sub: 'admin', iat: now, exp: now + MAX_AGE, sid: b64url(crypto.getRandomValues(new Uint8Array(12))) };
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv, additionalData: enc.encode(COOKIE) },
    key,
    enc.encode(JSON.stringify(payload))
  );
  const out = new Uint8Array(iv.length + ct.byteLength);
  out.set(iv, 0);
  out.set(new Uint8Array(ct), iv.length);
  return b64url(out);
}

export async function readSession(token) {
  if (!token || token.length > 512) return null;
  const key = await sessionKey();
  if (!key) return null;
  try {
    const raw = fromB64url(token);
    const iv = raw.slice(0, 12);
    const pt = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv, additionalData: enc.encode(COOKIE) },
      key,
      raw.slice(12)
    );
    const payload = JSON.parse(dec.decode(pt));
    if (payload.v !== 1 || payload.sub !== 'admin') return null;
    if (payload.exp < Date.now() / 1000) return null;
    return payload;
  } catch {
    return null;
  }
}

export const sessionCookie = (value, maxAge = MAX_AGE) => ({
  name: COOKIE,
  value,
  httpOnly: true,
  secure: PROD,
  sameSite: 'strict',
  path: '/',
  maxAge,
});
