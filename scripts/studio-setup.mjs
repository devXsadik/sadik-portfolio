#!/usr/bin/env node
// Generates the secrets for the admin panel ("Studio").
//
//   npm run studio:setup
//
// Prints environment variables to paste into Vercel (Settings → Environment
// Variables) and into a local .env.local file. Nothing is sent anywhere.
import crypto from 'node:crypto';
import readline from 'node:readline';

const B32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function base32(buf) {
  let bits = 0, value = 0, out = '';
  for (const byte of buf) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) { out += B32[(value >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits > 0) out += B32[(value << (5 - bits)) & 31];
  return out;
}

function ask(question, { hidden = false } = {}) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) {
      rl._writeToOutput = (s) => { if (s.includes(question)) rl.output.write(s); };
    }
    rl.question(question, (answer) => { rl.close(); if (hidden) process.stdout.write('\n'); resolve(answer); });
  });
}

const N = 2 ** 17, r = 8, p = 1;
const scrypt = (pw, salt) => new Promise((res, rej) =>
  crypto.scrypt(pw.normalize('NFKC'), salt, 64, { N, r, p, maxmem: 256 * 1024 * 1024 }, (e, k) => (e ? rej(e) : res(k))));

let password = process.env.STUDIO_PASSWORD;
if (!password) {
  password = await ask('Choose an admin password (12+ characters): ', { hidden: true });
  const again = await ask('Type it again: ', { hidden: true });
  if (password !== again) { console.error('\nThe passwords did not match.'); process.exit(1); }
}
if (password.length < 12) { console.error('\nUse at least 12 characters.'); process.exit(1); }

const salt = crypto.randomBytes(16);
const hash = ['scrypt', N, r, p, salt.toString('base64'), (await scrypt(password, salt)).toString('base64')].join(':');
const secret = crypto.randomBytes(48).toString('base64url');
const totp = base32(crypto.randomBytes(20));
const label = encodeURIComponent('Sadik Studio:admin');
const otpauth = `otpauth://totp/${label}?secret=${totp}&issuer=${encodeURIComponent('Sadik Studio')}&algorithm=SHA1&digits=6&period=30`;

console.log(`
Add these environment variables (Vercel → Project → Settings → Environment Variables):

ADMIN_PASSWORD_HASH=${hash}
ADMIN_SECRET=${secret}
ADMIN_TOTP_SECRET=${totp}

Two-factor login: in Google Authenticator, 1Password or Authy, choose
"Enter a setup key" and type the key below (time-based, 6 digits):

  ${totp.match(/.{1,4}/g).join(' ')}

or open this link on your phone:
  ${otpauth}

Leave ADMIN_TOTP_SECRET out if you don't want two-factor login.
Changing ADMIN_SECRET later signs out every device.
`);
