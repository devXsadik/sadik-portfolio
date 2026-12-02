'use client';
import { useId, useState } from 'react';
import ContactSteps from './ContactSteps';
import LocalTime from './LocalTime';
import { FadeUp, RiseText } from './motion';
import { splitEmphasis } from '@/lib/markdown';
import { isExternal, safeUrl } from '@/lib/site-defaults';

const control =
  'block w-full rounded-md border border-muted/45 bg-bg px-3.5 py-3 text-base text-fg placeholder:text-muted transition-[border-color,box-shadow] duration-200 hover:border-muted focus:border-accent focus:outline-none focus-visible:outline-none focus:ring-3 focus:ring-accent/20';

function Field({ label, as: Tag = 'input', ...rest }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">{label}</label>
      <Tag id={id} className={`${control} ${Tag === 'textarea' ? 'min-h-40 resize-y leading-relaxed' : 'h-12'}`} {...rest} />
    </div>
  );
}

function Row({ label, children }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-t border-line py-3.5">
      <dt className="text-muted">{label}</dt>
      <dd className="min-w-0 break-words">{children}</dd>
    </div>
  );
}

const link = 'underline decoration-muted/50 decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent';

export default function Contact({ contact, profile, socials = [] }) {
  const topics = (contact.topics || []).filter((t) => t.label);
  const steps = (contact.steps || []).filter((s) => s.title);
  const links = socials.filter((s) => s.label && s.url && !/^mailto:/i.test(s.url));
  const group = useId();
  const [pick, setPick] = useState(0);
  const [state, setState] = useState('idle'); // idle | sending | sent | error
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const topic = topics[pick];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  const submit = async (e) => {
    e.preventDefault();
    const payload = { ...Object.fromEntries(new FormData(e.currentTarget).entries()), topic: topic?.label || 'Contact' };
    setState('sending');
    setError('');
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
        window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`${payload.topic} from ${payload.name}`)}&body=${encodeURIComponent(body)}`;
        setState('idle');
        return;
      }
      const data = await res.json().catch(() => ({}));
      setError(res.status === 422 || res.status === 429 ? data.error : "Couldn't send. Try email instead.");
      setState('error');
    } catch {
      setError("Couldn't send. Try email instead.");
      setState('error');
    }
  };

  return (
    <section id="contact" className="border-t border-line bg-raised">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <h2 className="display text-balance text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08]">
            <RiseText parts={splitEmphasis(contact.heading).map((p) => ({ text: p.text }))} />
          </h2>
          {contact.text && <p className="mt-5 max-w-md text-lg leading-relaxed text-soft">{contact.text}</p>}

          <FadeUp y={16} className="mt-10 max-w-lg md:mt-14">
            <dl className="border-b border-line">
              <Row label="Email">
                <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <a href={`mailto:${profile.email}`} className={`${link} min-w-0 break-all`}>{profile.email}</a>
                  <button type="button" onClick={copy} aria-live="polite" className="text-sm text-muted transition-colors hover:text-fg">{copied ? 'Copied' : 'Copy'}</button>
                </span>
              </Row>
              <Row label="Location">
                <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                  {profile.location}
                  <LocalTime timezone={profile.timezone} city={false} className="text-sm tabular-nums text-muted" />
                </span>
              </Row>
              {profile.available && profile.availability && <Row label="Available">{profile.availability}</Row>}
              {links.length > 0 && (
                <Row label="Profiles">
                  <span className="flex flex-wrap gap-x-5 gap-y-1">
                    {links.map((s) => (
                      <a key={s.label} href={safeUrl(s.url)} target={isExternal(s.url) ? '_blank' : undefined} rel="noopener noreferrer" className={link}>{s.label}</a>
                    ))}
                  </span>
                </Row>
              )}
            </dl>
          </FadeUp>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {state === 'sent' ? (
            <FadeUp y={12} role="status" className="border-t-2 border-accent pt-8">
              <p className="display text-3xl">{contact.successTitle}</p>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-soft">{contact.successText}</p>
              <button type="button" onClick={() => setState('idle')} className={`mt-8 font-medium ${link}`}>Send another message</button>
            </FadeUp>
          ) : (
            <form onSubmit={submit} className="space-y-6">
              {topics.length > 0 && (
                <fieldset>
                  <legend className="mb-2 text-sm font-medium">{contact.topicLabel}</legend>
                  <div className="flex flex-wrap gap-x-7 gap-y-1">
                    {topics.map((t, i) => (
                      <label key={i} className="flex min-h-11 cursor-pointer items-center gap-2.5">
                        <input type="radio" name="topic" value={t.label} checked={pick === i} onChange={() => setPick(i)} className="h-[18px] w-[18px] accent-accent" id={`${group}-${i}`} />
                        {t.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Name" name="name" required maxLength={120} autoComplete="name" />
                <Field label="Email" name="email" type="email" required maxLength={200} autoComplete="email" />
              </div>
              <Field label="Message" as="textarea" name="message" required rows={6} maxLength={4000} placeholder={topic?.placeholder} />
              {/* Honeypot: hidden from people, filled in by bots. */}
              <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <button
                  type="submit"
                  disabled={state === 'sending'}
                  className="h-12 w-full rounded-md bg-accent px-7 font-medium text-accent-ink transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-60 sm:w-auto"
                >
                  {state === 'sending' ? 'Sending…' : contact.buttonLabel}
                </button>
                <p role="alert" className="text-sm text-fg empty:hidden">{state === 'error' ? error : ''}</p>
              </div>
            </form>
          )}
        </div>
      </div>
      {steps.length > 0 && <ContactSteps title={contact.stepsTitle} steps={steps} />}
      </div>
    </section>
  );
}
