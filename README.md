# Hanjala Habib Sadik: portfolio

Personal site and portfolio, with a built-in admin panel ("Studio") for editing
every piece of content, publishing blog posts and managing projects.

**Stack:** Next.js 15 (App Router) · React 19 · Tailwind CSS 4 · Motion · Lenis ·
Markdown content in Git · deployed on Vercel.

## How it fits together

```
content/
  site.json           profile, intro, about, experience, skills, links, SEO
  projects/*.md       one file per project (front matter + case study)
  posts/*.md          one file per blog post
public/uploads/       images uploaded from the admin
app/(site)/           the public website (statically generated)
app/admin/            the admin panel
app/api/admin/        admin API (auth, content, uploads)
```

Public pages are pre-rendered from the files in `content/`, so the site is fast
and needs no database. The admin edits those same files:

- **On Vercel** it commits them to GitHub through the GitHub API. Vercel sees the
  commit and redeploys, so changes are live in about a minute, and the Git
  history is a full audit log you can roll back.
- **Locally** (no `GITHUB_TOKEN`) it writes to the files on disk.

## Running it

```bash
npm install
cp .env.example .env.local      # then fill it in, or just set ADMIN_PASSWORD for a quick try
npm run dev                     # http://localhost:3000, admin at /admin
```

## Setting up the admin on Vercel

1. Run `npm run studio:setup` and choose a password. It prints
   `ADMIN_PASSWORD_HASH`, `ADMIN_SECRET` and `ADMIN_TOTP_SECRET`, and a setup key
   for your authenticator app (Google Authenticator, 1Password, Authy…).
2. Create a fine-grained GitHub token for **this repository only** with
   **Contents: Read and write**.
3. In Vercel → Settings → Environment Variables add the three values from step 1,
   plus `GITHUB_TOKEN`, `GITHUB_REPO=devXsadik/sadik-portfolio` and
   `GITHUB_BRANCH=main`. Redeploy.
4. Open `/admin`, sign in with your password and the 6-digit code.

On a Vercel **preview** deployment the admin saves to that preview's own branch
instead of `GITHUB_BRANCH`, so you can try it out without changing the live site.

## Security

| Layer | What it does |
| --- | --- |
| Password | Stored only as an **scrypt** hash (N=2¹⁷, r=8, p=1, 16-byte salt). Compared in constant time. |
| Second factor | Optional **TOTP** (RFC 6238, 30 s, ±1 step) with replay protection. |
| Sessions | **AES-256-GCM** encrypted, authenticated cookie. Key derived from `ADMIN_SECRET` with **HKDF-SHA256**. Expires after 12 hours. `__Host-` prefix, `HttpOnly`, `Secure`, `SameSite=Strict`. |
| Brute force | Per-IP and global failure limits with growing delays. |
| CSRF | SameSite=Strict cookie plus an Origin / Sec-Fetch-Site check on every write. |
| Admin pages | Rendered per request with a **nonce-based Content Security Policy** (`strict-dynamic`), `noindex`, `no-store`. |
| Whole site | HSTS (preload), CSP, `X-Frame-Options: DENY`, `nosniff`, strict referrer and permissions policies. |
| Uploads | Type checked by magic bytes, 4 MB limit, SVG refused, served with a sandboxing CSP. |
| Secrets | GitHub and Telegram tokens are only used on the server. Nothing secret is bundled into the browser. |

Rotate `ADMIN_SECRET` to sign out every device at once.

## Writing content by hand

Everything the admin does, you can also do in your editor. A project file looks like this:

```md
---
title: ComputePulse
summary: One sentence for lists and previews.
year: "2026"
role: ML and full-stack
context: Hackathon / Final-year project (optional)
category: AI & ML
tech: [Python, LightGBM, React]
cover: /images/work/computepulse.webp
github: https://github.com/…
live: https://…
featured: true      # show on the homepage
order: 2            # lower comes first
status: published   # or draft
---

The case study, in Markdown.
```
