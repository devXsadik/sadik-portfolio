'use client';
import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

export default function LoginForm() {
  const [info, setInfo] = useState(null);
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [shake, setShake] = useState(0);
  const pwRef = useRef(null);

  useEffect(() => {
    fetch('/api/admin/login', { cache: 'no-store' })
      .then((r) => r.json())
      .then(setInfo)
      .catch(() => setInfo({ configured: false }));
    pwRef.current?.focus();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ password, code }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || 'Sign-in failed.');
        setShake((s) => s + 1);
        setCode('');
        return;
      }
      const next = new URLSearchParams(window.location.search).get('next');
      // Only follow redirects that stay inside the admin.
      window.location.replace(next && /^\/admin(\/[\w\-/]*)?$/.test(next) ? next : '/admin');
    } catch {
      setError('Network error. Try again.');
    } finally {
      setBusy(false);
    }
  };

  const input =
    'w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-[15px] text-fg outline-none transition-colors placeholder:text-muted/60 focus:border-fg';

  return (
    <main className="grid min-h-screen bg-bg md:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-fg p-12 text-bg md:flex md:flex-col md:justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.1em] opacity-60">Studio · Private</p>
        <div>
          <p className="serif text-6xl leading-[0.95]">
            Write, edit, <span className="serif-em text-accent">publish.</span>
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed opacity-70">
            Everything on the site is managed from here. Changes are committed to GitHub and go live in about a minute.
          </p>
        </div>
        <ul className="space-y-1.5 font-mono text-[11px] opacity-50">
          <li>AES-256-GCM encrypted sessions</li>
          <li>scrypt password hashing · optional TOTP 2FA</li>
          <li>Strict CSP · SameSite=Strict cookies</li>
        </ul>
      </section>

      <section className="flex items-center justify-center px-6 py-16">
        <motion.form
          key={shake}
          onSubmit={submit}
          animate={shake ? { x: [0, -8, 8, -5, 5, 0] } : undefined}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm"
        >
          <div className="flex items-baseline gap-1.5">
            <span className="serif text-4xl">Studio</span>
            <span className="h-2 w-2 rounded-full bg-accent" />
          </div>
          <p className="mt-2 text-sm text-muted">Sign in to manage your portfolio.</p>

          {info && !info.configured && (
            <div className="mt-6 rounded-lg border border-accent/40 bg-accent/5 p-4 text-sm leading-relaxed text-soft">
              The admin isn&apos;t set up yet. Run <code className="font-mono text-xs">npm run studio:setup</code> and add the
              values it prints to your environment variables.
            </div>
          )}

          <label className="mt-8 block">
            <span className="mb-1.5 block text-xs font-medium text-soft">Password</span>
            <div className="relative">
              <input
                ref={pwRef}
                type={show ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${input} pr-16`}
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute inset-y-0 right-2 my-auto h-7 rounded px-2 text-xs text-muted hover:text-fg"
              >
                {show ? 'Hide' : 'Show'}
              </button>
            </div>
          </label>

          {info?.twoFactor && (
            <label className="mt-4 block">
              <span className="mb-1.5 block text-xs font-medium text-soft">6-digit code from your authenticator app</span>
              <input
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="\d{6}"
                maxLength={6}
                required
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                className={`${input} font-mono tracking-[0.4em]`}
                placeholder="••••••"
              />
            </label>
          )}

          {error && (
            <p role="alert" className="mt-4 text-sm text-accent">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy || (info && !info.configured)}
            className="mt-6 flex h-11 w-full items-center justify-center rounded-lg bg-fg text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-accent-ink disabled:opacity-50"
          >
            {busy ? 'Checking…' : 'Sign in'}
          </button>

          <a href="/" className="mt-8 block text-center text-xs text-muted hover:text-fg">
            ← Back to the site
          </a>
        </motion.form>
      </section>
    </main>
  );
}
