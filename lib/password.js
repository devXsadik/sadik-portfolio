// Password and second-factor checks for the admin login. Node runtime only.
import crypto from 'node:crypto';

const scrypt = (password, salt, keylen, opts) =>
  new Promise((resolve, reject) =>
    crypto.scrypt(password, salt, keylen, opts, (err, key) => (err ? reject(err) : resolve(key)))
  );

// Unicode NFKC form, so the same characters typed on different keyboards or
// input methods always produce the same hash.
const normalise = (s) => s.normalize('NFKC');

/**
 * Hash format: scrypt:N:r:p:<salt base64>:<hash base64> (no "$", so .env files can't mangle it)
 * Generate one with `npm run studio:setup`.
 */
export async function hashPassword(password, { N = 2 ** 17, r = 8, p = 1 } = {}) {
  const salt = crypto.randomBytes(16);
  const key = await scrypt(normalise(password), salt, 64, { N, r, p, maxmem: 256 * 1024 * 1024 });
  return ['scrypt', N, r, p, salt.toString('base64'), key.toString('base64')].join(':');
}

async function verifyScrypt(password, stored) {
  const [alg, N, r, p, saltB64, hashB64] = stored.split(':');
  if (alg !== 'scrypt' || !saltB64 || !hashB64) return false;
  const salt = Buffer.from(saltB64, 'base64');
  const expected = Buffer.from(hashB64, 'base64');
  const key = await scrypt(normalise(password), salt, expected.length, {
    N: Number(N),
    r: Number(r),
    p: Number(p),
    maxmem: 256 * 1024 * 1024,
  });
  return crypto.timingSafeEqual(key, expected);
}

export function passwordMode() {
  if (process.env.ADMIN_PASSWORD_HASH) return 'scrypt';
  if (process.env.ADMIN_PASSWORD) return 'plain';
  return 'none';
}

export async function verifyPassword(input) {
  if (typeof input !== 'string' || !input || input.length > 1024) return false;
  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (hash) return verifyScrypt(input, hash.trim());
  const plain = process.env.ADMIN_PASSWORD;
  if (!plain) return false;
  // Compare fixed-length digests so neither content nor length leaks through timing.
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(plain).digest();
  return crypto.timingSafeEqual(a, b);
}

// ─── TOTP (RFC 6238), compatible with Google Authenticator, 1Password, Authy ───
const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export function base32Encode(buf) {
  let bits = 0;
  let value = 0;
  let out = '';
  for (const byte of buf) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += B32[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += B32[(value << (5 - bits)) & 31];
  return out;
}

function base32Decode(str) {
  const clean = str.toUpperCase().replace(/[^A-Z2-7]/g, '');
  let bits = 0;
  let value = 0;
  const out = [];
  for (const ch of clean) {
    value = (value << 5) | B32.indexOf(ch);
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return Buffer.from(out);
}

function hotp(key, counter) {
  const msg = Buffer.alloc(8);
  msg.writeBigUInt64BE(BigInt(counter));
  const mac = crypto.createHmac('sha1', key).update(msg).digest();
  const offset = mac[mac.length - 1] & 15;
  const code = (mac.readUInt32BE(offset) & 0x7fffffff) % 1_000_000;
  return String(code).padStart(6, '0');
}

export function totpEnabled() {
  return Boolean(process.env.ADMIN_TOTP_SECRET);
}

let lastUsedStep = 0;

export function verifyTotp(code) {
  const secret = process.env.ADMIN_TOTP_SECRET;
  if (!secret) return true;
  if (typeof code !== 'string' || !/^\d{6}$/.test(code.trim())) return false;
  const key = base32Decode(secret);
  const step = Math.floor(Date.now() / 1000 / 30);
  for (const s of [step, step - 1, step + 1]) {
    const candidate = Buffer.from(hotp(key, s));
    if (crypto.timingSafeEqual(candidate, Buffer.from(code.trim())) && s > lastUsedStep) {
      lastUsedStep = s; // a code can't be replayed on this instance
      return true;
    }
  }
  return false;
}

export function currentTotp(secret) {
  return hotp(base32Decode(secret), Math.floor(Date.now() / 1000 / 30));
}
