// Content Security Policy helpers shared by next.config.mjs and middleware.
import { THEMES } from './themes.js';

const DEV = process.env.NODE_ENV !== 'production';

// The inline script in app/layout.jsx that applies the saved theme before
// first paint. Its SHA-256 hash is allowed by the admin's strict policy.
// 'light' and 'dark' are values saved by the old two-way switch.
export const THEME_SCRIPT = `(function(){try{var m=${JSON.stringify(
  Object.fromEntries(THEMES.map((t) => [t.id, t.dark ? 1 : 0]))
)},e=document.documentElement,t=localStorage.getItem('theme');if(t==='light')t='daylight';if(t==='dark')t='midnight';if(t in m){e.dataset.theme=t}if(t in m?m[t]:matchMedia('(prefers-color-scheme: dark)').matches)e.classList.add('dark')}catch(x){}})()`;

let themeHash = null;
export async function themeScriptHash() {
  if (themeHash) return themeHash;
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(THEME_SCRIPT));
  themeHash = `'sha256-${btoa(String.fromCharCode(...new Uint8Array(digest)))}'`;
  return themeHash;
}

const base = [
  "default-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "manifest-src 'self'",
  "worker-src 'self' blob:",
];

// Public pages are pre-rendered static HTML, where Next.js inlines small
// bootstrapping scripts, so inline scripts are allowed there. Nothing on the
// public site renders user input as HTML.
export function publicCsp() {
  return [
    ...base,
    "base-uri 'self'",
    `script-src 'self' 'unsafe-inline'${DEV ? " 'unsafe-eval'" : ''}`,
    ...(DEV ? [] : ['upgrade-insecure-requests']),
  ].join('; ');
}

// The admin is rendered per request, so every script gets a fresh nonce and
// nothing else may run.
export async function adminCsp(nonce) {
  return [
    ...base,
    "base-uri 'none'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' ${await themeScriptHash()}${DEV ? " 'unsafe-eval'" : ''}`,
    ...(DEV ? [] : ['upgrade-insecure-requests']),
  ].join('; ');
}
