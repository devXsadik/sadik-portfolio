'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Magnetic from './Magnetic';
import { EASE, RiseText, SectionHead } from './motion';
import { splitEmphasis } from '@/lib/markdown';

const TOPICS = ['A project', 'A job or internship', 'Just saying hi'];

export default function Contact({ contact, profile }) {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const submit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    payload.topic = topic;
    setState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setState('sent');
        return;
      }
      if (res.status === 503) {
        // No delivery configured: hand over to the visitor's mail app.
        const body = `${payload.message}\n\n${payload.name}${payload.email ? ` (${payload.email})` : ''}`;
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`${topic} from ${payload.name}`)}&body=${encodeURIComponent(body)}`;
        setState('idle');
        return;
      }
      setState('error');
    } catch {
      setState('error');
    }
  };

  const input =
    'w-full border-0 border-b border-line bg-transparent py-3 text-lg text-fg placeholder:text-muted/70 transition-colors focus:border-fg focus:outline-none focus-visible:outline-none';

  return (
    <section id="contact" className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
      <SectionHead index="05" label="Contact" />

      <div className="mt-12 grid gap-16 md:mt-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <h2 className="serif text-[clamp(2.8rem,6.5vw,6.5rem)] leading-[0.95] tracking-[-0.025em]">
            <RiseText parts={splitEmphasis(contact.heading)} />
          </h2>
          <p className="mt-8 max-w-md text-lg text-soft">{contact.text}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-14 items-center rounded-full bg-fg px-7 font-medium text-bg transition-colors duration-300 hover:bg-accent hover:text-accent-ink"
              >
                Email me
              </a>
            </Magnetic>
            <button type="button" onClick={copy} className="link-u font-mono text-sm text-soft hover:text-fg">
              {copied ? 'Copied ✓' : profile.email}
            </button>
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <AnimatePresence mode="wait">
            {state === 'sent' ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="border-t border-line pt-8"
              >
                <p className="serif text-4xl">Thank you.</p>
                <p className="mt-3 text-soft">Your message is on its way. I&apos;ll get back to you soon.</p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} className="space-y-8" exit={{ opacity: 0 }}>
                <fieldset>
                  <legend className="label mb-3">I&apos;m writing about</legend>
                  <div className="flex flex-wrap gap-2">
                    {TOPICS.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setTopic(t)}
                        aria-pressed={topic === t}
                        className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                          topic === t ? 'border-fg bg-fg text-bg' : 'border-line text-soft hover:border-fg'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <label className="block">
                  <span className="sr-only">Your name</span>
                  <input name="name" required maxLength={120} placeholder="Your name" className={input} autoComplete="name" />
                </label>
                <label className="block">
                  <span className="sr-only">Your email</span>
                  <input name="email" type="email" required maxLength={200} placeholder="you@example.com" className={input} autoComplete="email" />
                </label>
                <label className="block">
                  <span className="sr-only">Message</span>
                  <textarea name="message" required rows={4} maxLength={4000} placeholder="What are you working on?" className={`${input} resize-none`} />
                </label>
                {/* Honeypot: hidden from people, filled in by bots. */}
                <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={state === 'sending'}
                    className="group inline-flex items-center gap-3 font-medium disabled:opacity-60"
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-full border border-fg transition-all duration-300 group-hover:bg-fg group-hover:text-bg">
                      →
                    </span>
                    {state === 'sending' ? 'Sending…' : 'Send message'}
                  </button>
                  {state === 'error' && <p className="text-sm text-accent">Couldn&apos;t send. Try email instead.</p>}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
