import React, { useRef, useState, useCallback } from 'react';
import { Mail, MapPin, Send, ArrowUpRight, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import Reveal from './Reveal';
import { SOCIALS, PERSONAL } from '../data/constants';

const EMAILJS = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const TELEGRAM = {
  botToken: import.meta.env.VITE_TELEGRAM_BOT_TOKEN,
  chatId: import.meta.env.VITE_TELEGRAM_CHAT_ID,
};

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

const contactInfo = [
  { icon: Mail, title: 'Email', value: PERSONAL.email, href: `mailto:${PERSONAL.email}` },
  { icon: MapPin, title: 'Location', value: PERSONAL.location, href: null },
  ...SOCIALS.filter(s => s.label !== 'Email').map(s => ({ icon: s.Icon, title: s.label, value: s.handle, href: s.href })),
];

const inputBase =
  'w-full px-4 py-3 rounded-xl bg-zinc-900/60 border border-zinc-800 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/15 transition-all duration-200';

const Contact = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  const validate = useCallback(() => {
    const form = formRef.current;
    const data = new FormData(form);
    const newErrors = {};
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();
    if (!name) newErrors.name = 'Name is required';
    if (!email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Enter a valid email';
    if (!message || message.length < 10) newErrors.message = 'Message must be at least 10 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const form = formRef.current;
    const data = new FormData(form);

    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const subject = (data.get('subject') || 'Portfolio Website').toString().trim();
    const message = (data.get('message') || '').toString().trim();

    const formattedDate = new Date().toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    const sourceUrl = window.location.origin;

    const hasTelegram = Boolean(TELEGRAM.botToken && TELEGRAM.chatId);
    const hasEmailJS = Boolean(EMAILJS.serviceId && EMAILJS.templateId && EMAILJS.publicKey);

    if (hasTelegram || hasEmailJS) {
      setStatus('sending');

      let aiSummarySection = '';
      if (GROQ_API_KEY && hasTelegram) {
        try {
          const aiResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${GROQ_API_KEY}`,
            },
            body: JSON.stringify({
              model: 'llama-3.1-8b-instant',
              messages: [
                {
                  role: 'system',
                  content: `You are an elite executive CRM analyst for Hanjala Habib Sadik, a Full-Stack Web Developer. Analyze the contact form inquiry and output exact HTML briefing inside 2 lines without markdown codeblocks or extra text:
Line 1: 🎯 <b>Classification:</b> [Job Offer / Contract Inquiry / Collaboration / General Greeting / Spam]
Line 2: 🔍 <b>Executive Briefing:</b> [1 clear, professional sentence summarizing what the client wants or recommending next steps. Never use robotic phrases like 'unknown purpose'. Be insightful and polished.]`,
                },
                {
                  role: 'user',
                  content: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage: ${message}`,
                },
              ],
              temperature: 0.3,
              max_tokens: 120,
            }),
          });
          if (aiResponse.ok) {
            const aiData = await aiResponse.json();
            const analysis = aiData.choices?.[0]?.message?.content?.trim();
            if (analysis) {
              aiSummarySection = `\n━━━━━━━━━━━━━━━━━━━━\n💡 <b>AI EXECUTIVE SUMMARY</b>\n<blockquote>${analysis}</blockquote>`;
            }
          }
        } catch (err) {
          console.warn('AI lead analysis skipped:', err);
        }
      }

      const telegramMessage = `⚡ <b>NEW PORTFOLIO INQUIRY</b> ⚡\n━━━━━━━━━━━━━━━━━━━━\n\n<blockquote>👤 <b>Client Name:</b>\n${name}\n\n📧 <b>Contact Email:</b>\n<code>${email}</code>\n\n📝 <b>Subject:</b>\n${subject}\n\n💬 <b>Message Content:</b>\n<i>"${message}"</i></blockquote>${aiSummarySection}\n━━━━━━━━━━━━━━━━━━━━\n🕒 <b>Submitted:</b> <code>${formattedDate}</code>\n🌐 <b>Source URL:</b> <code>${sourceUrl}</code>`;

      const promises = [];

      if (hasTelegram) {
        const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(`Re: ${subject || 'Portfolio Inquiry'}`)}`;
        const sendTelegram = fetch(`https://api.telegram.org/bot${TELEGRAM.botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: TELEGRAM.chatId,
            text: telegramMessage,
            parse_mode: 'HTML',
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text: `📧 Open Gmail to Reply (${name})`,
                    url: gmailComposeUrl,
                  },
                ],
              ],
            },
          }),
        }).then(async res => {
          if (!res.ok) {
            const errText = await res.text();
            console.error('Telegram API error response:', res.status, errText);
            throw new Error(`Telegram error status ${res.status}: ${errText}`);
          }
          return res.json();
        });
        promises.push(sendTelegram);
      }

      if (hasEmailJS) {
        promises.push(emailjs.sendForm(EMAILJS.serviceId, EMAILJS.templateId, form, { publicKey: EMAILJS.publicKey }));
      }

      try {
        const results = await Promise.allSettled(promises);
        const anySuccess = results.some(r => r.status === 'fulfilled');

        if (anySuccess) {
          setStatus('success');
          form.reset();
          setTimeout(() => setStatus('idle'), 5000);
        } else {
          throw new Error('All delivery methods failed');
        }
      } catch (err) {
        console.error('Contact form delivery error:', err);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 6000);
      }
      return;
    }

    // Fallback: open the user's mail client with prefilled content
    const fallbackSubject = encodeURIComponent(subject || 'Portfolio inquiry');
    const fallbackBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nSubmitted At: ${formattedDate}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PERSONAL.email}?subject=${fallbackSubject}&body=${fallbackBody}`;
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
                  <label htmlFor="name" className="block text-xs font-medium text-zinc-400 mb-2">Name <span className="text-red-400">*</span></label>
                  <input id="name" name="name" type="text" required minLength={2} placeholder="Your name" className={`${inputBase} ${errors.name ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/15' : ''}`} />
                  {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-medium text-zinc-400 mb-2">Email <span className="text-red-400">*</span></label>
                  <input id="email" name="email" type="email" required placeholder="you@example.com" className={`${inputBase} ${errors.email ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/15' : ''}`} />
                  {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-xs font-medium text-zinc-400 mb-2">Subject</label>
                <input id="subject" name="subject" type="text" placeholder="What's this about?" className={inputBase} />
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-medium text-zinc-400 mb-2">Message <span className="text-red-400">*</span></label>
                <textarea id="message" name="message" rows={5} required minLength={10} placeholder="Tell me about your project..." className={`${inputBase} resize-none ${errors.message ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/15' : ''}`} />
                {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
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
                    <CheckCircle2 size={16} /> Message sent via Telegram & AI — I'll reply soon! 🚀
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
