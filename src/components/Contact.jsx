import React, { useRef, useState } from 'react';
import { Mail, MapPin, Send, Github, Linkedin, ArrowUpRight, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import Reveal from './Reveal';

const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const EMAIL_TO = 'Sadik.work.bd@gmail.com';

const contactInfo = [
  { icon: Mail, title: 'Email', value: 'Sadik.work.bd@gmail.com', href: 'mailto:Sadik.work.bd@gmail.com' },
  { icon: MapPin, title: 'Location', value: 'Dhaka, Bangladesh', href: null },
  { icon: Github, title: 'GitHub', value: '@sadikworkbd5622', href: 'https://github.com/sadikworkbd5622' },
  { icon: Linkedin, title: 'LinkedIn', value: '/in/hanjala-habib-sadik', href: 'https://www.linkedin.com/in/hanjala-habib-sadik-644680346/' },
];

const inputBase =
  'w-full px-4 py-3 rounded-xl bg-zinc-900/60 border border-zinc-800 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/15 transition-all duration-200';

const Contact = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;

    if (EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey) {
      try {
        setStatus('sending');
        await emailjs.sendForm(EMAILJS.serviceId, EMAILJS.templateId, form, { publicKey: EMAILJS.publicKey });
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus('idle'), 5000);
      } catch (err) {
        console.error('EmailJS error:', err);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 6000);
      }
      return;
    }

    // Fallback: open the user's mail client with prefilled content
    const data = new FormData(form);
    const subject = encodeURIComponent(data.get('subject') || 'Portfolio inquiry');
    const body = encodeURIComponent(
      `Name: ${data.get('name') || ''}\nEmail: ${data.get('email') || ''}\n\n${data.get('message') || ''}`
    );
    window.location.href = `mailto:${EMAIL_TO}?subject=${subject}&body=${body}`;
  };

  const sending = status === 'sending';

  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(34,197,94,0.05)_0%,_transparent_60%)]" />
      <div className="section-container relative z-10">
        <Reveal>
          <p className="section-label">
            <span className="h-px w-6 bg-emerald-400" /> Contact
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-zinc-100 mb-4 leading-tight">
            Let's <span className="text-gradient">Work Together</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-zinc-400 text-lg mb-14 max-w-2xl">
            Have a project in mind or just want to say hi? I'm always open to discussing new opportunities,
            interesting tech, and great ideas.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-5 gap-8 lg:gap-10">
          <div className="md:col-span-2 grid sm:grid-cols-2 md:grid-cols-1 gap-4">
            {contactInfo.map((info, i) => {
              const Inner = (
                <div className="glow-card group h-full rounded-2xl bg-zinc-900/50 border border-zinc-800 p-5 flex items-start gap-4">
                  <span className="grid place-items-center w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/15 shrink-0">
                    <info.icon className="text-emerald-400" size={19} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-semibold text-zinc-100 mb-0.5 flex items-center gap-1">
                      {info.title}
                      {info.href && (
                        <ArrowUpRight size={13} className="text-zinc-600 group-hover:text-emerald-400 transition-colors" />
                      )}
                    </h3>
                    <p className="text-zinc-400 text-sm truncate group-hover:text-emerald-300 transition-colors">
                      {info.value}
                    </p>
                  </div>
                </div>
              );
              return (
                <Reveal key={info.title} delay={i * 0.06} direction="left">
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="block cursor-pointer"
                    >
                      {Inner}
                    </a>
                  ) : (
                    Inner
                  )}
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.1} direction="right" className="md:col-span-3">
            <form
              ref={formRef}
              className="glow-card rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6 sm:p-8 space-y-5"
              onSubmit={handleSubmit}
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-medium text-zinc-400 mb-2">Name</label>
                  <input id="name" name="name" type="text" placeholder="Your name" className={inputBase} />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-zinc-400 mb-2">Email</label>
                  <input id="email" name="email" type="email" placeholder="you@example.com" className={inputBase} />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-xs font-medium text-zinc-400 mb-2">Subject</label>
                <input id="subject" name="subject" type="text" placeholder="What's this about?" className={inputBase} />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-medium text-zinc-400 mb-2">Message</label>
                <textarea id="message" name="message" rows={5} placeholder="Tell me about your project..." className={`${inputBase} resize-none`} />
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" disabled={sending} className="btn-primary w-full sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed">
                  {sending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </button>

                {status === 'success' && (
                  <span className="inline-flex items-center gap-2 text-sm text-emerald-400">
                    <CheckCircle2 size={16} /> Message sent — I'll reply soon!
                  </span>
                )}
                {status === 'error' && (
                  <span className="inline-flex items-center gap-2 text-sm text-red-400">
                    <AlertCircle size={16} /> Something went wrong. Try email directly.
                  </span>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
