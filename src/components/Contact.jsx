import React, { useRef, useState, useCallback } from 'react';
import {
  Mail, MapPin, Send, ArrowUpRight, Loader2,
  CheckCircle2, AlertCircle, Clock, Sparkles, MessageSquare,
  Briefcase, Building2, Handshake, HelpCircle, DollarSign, Calendar,
} from 'lucide-react';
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

const INQUIRY_TYPES = [
  { value: 'freelance', label: 'Freelance Project' },
  { value: 'fulltime', label: 'Full-time Job Offer' },
  { value: 'contract', label: 'Contract / Remote Role' },
  { value: 'collaboration', label: 'Collaboration / Partnership' },
  { value: 'consulting', label: 'Consulting / Technical Advice' },
  { value: 'maintenance', label: 'Bug Fix / Maintenance' },
  { value: 'general', label: 'General Inquiry' },
  { value: 'other', label: 'Other' },
];

const inquiryWelcome = [
  { icon: Briefcase, label: 'Freelance & contract work' },
  { icon: Building2, label: 'Full-time job opportunities' },
  { icon: Handshake, label: 'Collaborations & partnerships' },
  { icon: HelpCircle, label: 'Questions, feedback & ideas' },
];

const contactChannels = [
  {
    icon: Mail,
    title: 'Email',
    value: PERSONAL.email,
    href: `mailto:${PERSONAL.email}`,
    accent: 'text-emerald-400',
    iconBg: 'bg-emerald-500/10 border-emerald-500/15',
    strip: 'from-emerald-500/40 via-teal-500/20 to-transparent',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: PERSONAL.location,
    href: null,
    accent: 'text-sky-400',
    iconBg: 'bg-sky-500/10 border-sky-500/15',
    strip: 'from-sky-500/40 via-blue-500/20 to-transparent',
  },
  ...SOCIALS.filter((s) => s.label !== 'Email').map((s, i) => ({
    icon: s.Icon,
    title: s.label,
    value: s.handle,
    href: s.href,
    accent: i === 0 ? 'text-violet-400' : 'text-cyan-400',
    iconBg: i === 0 ? 'bg-violet-500/10 border-violet-500/15' : 'bg-cyan-500/10 border-cyan-500/15',
    strip: i === 0
      ? 'from-violet-500/40 via-purple-500/20 to-transparent'
      : 'from-cyan-500/40 via-teal-500/20 to-transparent',
  })),
];

const highlights = [
  { icon: Clock, label: '24h response time' },
  { icon: MessageSquare, label: 'All inquiry types welcome' },
  { icon: Sparkles, label: 'Open to new projects' },
];

const inputBase =
  'w-full px-4 py-3 rounded-xl bg-zinc-950/60 border border-zinc-800/80 text-zinc-100 placeholder-zinc-600 text-sm focus:outline-none focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10 transition-all duration-200';

const selectBase =
  'w-full px-4 py-3 rounded-xl bg-zinc-950/60 border border-zinc-800/80 text-zinc-100 text-sm focus:outline-none focus:border-emerald-500/40 focus:ring-2 focus:ring-emerald-500/10 transition-all duration-200 appearance-none cursor-pointer';

const escapeTelegramHtml = (text) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const fieldOrDash = (value) => (value ? escapeTelegramHtml(value) : 'Not provided');

const getInquiryLabel = (value) =>
  INQUIRY_TYPES.find((t) => t.value === value)?.label || value || 'General Inquiry';

const INQUIRY_PRIORITY = {
  fulltime: 'High',
  contract: 'High',
  freelance: 'Medium',
  collaboration: 'Medium',
  consulting: 'Medium',
  maintenance: 'Normal',
  general: 'Normal',
  other: 'Normal',
};

const buildInquiryRef = () => {
  const now = new Date();
  const stamp = now.toISOString().slice(0, 10).replace(/-/g, '');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `INQ-${stamp}-${rand}`;
};

const buildTelegramInquiryMessage = ({
  inquiryLabel,
  resolvedSubject,
  name,
  email,
  company,
  phone,
  budget,
  timeline,
  message,
  formattedDate,
  sourceUrl,
  aiSummary,
  inquiryType,
}) => {
  const ref = buildInquiryRef();
  const priority = INQUIRY_PRIORITY[inquiryType] || 'Normal';
  const firstName = name.split(' ')[0];

  const lines = [
    '<b>PORTFOLIO INQUIRY RECEIVED</b>',
    `<i>Reference: ${ref}</i>`,
    '──────────────────────',
    '',
    '<b>INQUIRY OVERVIEW</b>',
    `<b>Type:</b> ${escapeTelegramHtml(inquiryLabel)}`,
    `<b>Subject:</b> ${escapeTelegramHtml(resolvedSubject)}`,
    `<b>Priority:</b> ${priority}`,
    '',
    '<b>CLIENT INFORMATION</b>',
    `<b>Name:</b> ${escapeTelegramHtml(name)}`,
    `<b>Email:</b> <code>${escapeTelegramHtml(email)}</code>`,
    `<b>Company:</b> ${fieldOrDash(company)}`,
    `<b>Phone:</b> ${fieldOrDash(phone)}`,
    '',
    '<b>PROJECT DETAILS</b>',
    `<b>Budget:</b> ${fieldOrDash(budget)}`,
    `<b>Timeline:</b> ${fieldOrDash(timeline)}`,
    '',
    '──────────────────────',
    '<b>CLIENT MESSAGE</b>',
    `<blockquote expandable>${escapeTelegramHtml(message)}</blockquote>`,
  ];

  if (aiSummary) {
    lines.push(
      '',
      '──────────────────────',
      '<b>AI EXECUTIVE BRIEF</b>',
      `<blockquote expandable>${aiSummary}</blockquote>`,
    );
  }

  lines.push(
    '',
    '──────────────────────',
    '<b>SUBMISSION LOG</b>',
    `<b>Received:</b> <code>${escapeTelegramHtml(formattedDate)}</code>`,
    `<b>Source:</b> <code>${escapeTelegramHtml(sourceUrl)}</code>`,
    `<b>Status:</b> Awaiting response`,
    '',
    `<i>Reply to ${escapeTelegramHtml(firstName)} within 24 hours.</i>`,
  );

  return lines.join('\n');
};

const Contact = () => {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});

  const validate = useCallback(() => {
    const form = formRef.current;
    const data = new FormData(form);
    const newErrors = {};
    const name = (data.get('name') || '').toString().trim();
    const email = (data.get('email') || '').toString().trim();
    const inquiryType = (data.get('inquiry_type') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();
    const phone = (data.get('phone') || '').toString().trim();

    if (!name) newErrors.name = 'Name is required';
    if (!email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Enter a valid email';
    if (!inquiryType) newErrors.inquiry_type = 'Please select an inquiry type';
    if (!message || message.length < 10) newErrors.message = 'Message must be at least 10 characters';
    if (phone && !/^[+\d\s()-]{7,20}$/.test(phone)) newErrors.phone = 'Enter a valid phone number';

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
    const inquiryType = (data.get('inquiry_type') || '').toString().trim();
    const company = (data.get('company') || '').toString().trim();
    const phone = (data.get('phone') || '').toString().trim();
    const budget = (data.get('budget') || '').toString().trim();
    const timeline = (data.get('timeline') || '').toString().trim();
    const subject = (data.get('subject') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();

    const inquiryLabel = getInquiryLabel(inquiryType);
    const resolvedSubject = subject || `${inquiryLabel} — Portfolio Inquiry`;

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

      let aiSummary = '';
      if (GROQ_API_KEY && hasTelegram) {
        try {
          const aiResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${GROQ_API_KEY}`,
            },
            body: JSON.stringify({
              model: 'llama-3.1-8b-instant',
              messages: [
                {
                  role: 'system',
                  content: `You are an executive CRM analyst for Hanjala Habib Sadik, a Full-Stack Web Developer. Analyze the portfolio inquiry and respond with exactly 3 HTML lines (no markdown, no code blocks):
Line 1: <b>Classification:</b> [Job Offer / Freelance / Contract / Collaboration / Consulting / Maintenance / General / Spam]
Line 2: <b>Summary:</b> [One professional sentence — client intent, scope, and urgency]
Line 3: <b>Next Step:</b> [One actionable recommendation — e.g. Schedule discovery call, Send rate card, Request scope document, Archive as spam]`,
                },
                {
                  role: 'user',
                  content: `Inquiry Type: ${inquiryLabel}\nName: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\nPhone: ${phone || 'N/A'}\nBudget: ${budget || 'N/A'}\nTimeline: ${timeline || 'N/A'}\nSubject: ${resolvedSubject}\nMessage: ${message}`,
                },
              ],
              temperature: 0.3,
              max_tokens: 180,
            }),
          });
          if (aiResponse.ok) {
            const aiData = await aiResponse.json();
            const analysis = aiData.choices?.[0]?.message?.content?.trim();
            if (analysis) {
              aiSummary = analysis;
            }
          }
        } catch (err) {
          console.warn('AI lead analysis skipped:', err);
        }
      }

      const telegramMessage = buildTelegramInquiryMessage({
        inquiryLabel,
        resolvedSubject,
        name,
        email,
        company,
        phone,
        budget,
        timeline,
        message,
        formattedDate,
        sourceUrl,
        aiSummary,
        inquiryType,
      });

      const promises = [];

      if (hasTelegram) {
        const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(`Re: ${resolvedSubject}`)}&body=${encodeURIComponent(`Hi ${name},\n\nThank you for your inquiry via my portfolio. I have received your message and will respond within 24 hours.\n\nBest regards,\n${PERSONAL.name}\n`)}`;
        const sendTelegram = fetch(`https://api.telegram.org/bot${TELEGRAM.botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: TELEGRAM.chatId,
            text: telegramMessage,
            parse_mode: 'HTML',
            disable_web_page_preview: true,
            reply_markup: {
              inline_keyboard: [
                [
                  {
                    text: `Reply to ${name.split(' ')[0]} via Gmail`,
                    url: gmailComposeUrl,
                  },
                ],
              ],
            },
          }),
        }).then(async (res) => {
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
        const anySuccess = results.some((r) => r.status === 'fulfilled');

        if (anySuccess) {
          setStatus('success');
          form.reset();
          setTimeout(() => setStatus('idle'), 6000);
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

    const fallbackSubject = encodeURIComponent(resolvedSubject);
    const fallbackBody = encodeURIComponent(
      [
        `Inquiry Type: ${inquiryLabel}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || 'N/A'}`,
        `Phone: ${phone || 'N/A'}`,
        `Budget: ${budget || 'N/A'}`,
        `Timeline: ${timeline || 'N/A'}`,
        `Submitted At: ${formattedDate}`,
        '',
        'Message:',
        message,
      ].join('\n')
    );
    window.location.href = `mailto:${PERSONAL.email}?subject=${fallbackSubject}&body=${fallbackBody}`;
  };

  const sending = status === 'sending';

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(34,197,94,0.05)_0%,_transparent_55%)]" />
      <div className="absolute inset-0 grid-bg opacity-40" />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="grid lg:grid-cols-[1fr_auto] gap-6 items-end mb-12">
          <div className="max-w-3xl">
            <Reveal>
              <p className="section-label">
                <span className="h-px w-6 bg-emerald-400" /> Contact
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-zinc-100 mb-4 leading-tight">
                Let&apos;s <span className="text-gradient">Work Together</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-zinc-400 text-lg leading-relaxed">
                Share your project details, job offer, collaboration idea, or any question.
                The more context you provide, the faster I can help — all inquiry types are welcome.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12} direction="right">
            <div className="hidden lg:inline-flex items-center gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] px-4 py-2.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-medium text-emerald-300">Available for new projects</span>
            </div>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left column */}
          <div className="lg:col-span-5 min-w-0 space-y-4">
            <Reveal delay={0.14} direction="left" className="min-w-0">
              <div className="glow-card gradient-border rounded-3xl border border-zinc-800/80 bg-zinc-900/50 overflow-hidden">
                <div className="h-1 w-full bg-gradient-to-r from-emerald-500/50 via-teal-500/30 to-transparent" />
                <div className="p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400 mb-3">
                    What you can share
                  </p>
                  <h3 className="font-display text-xl font-bold text-zinc-100 mb-2 leading-snug">
                    Every detail helps me respond better
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                    Include project scope, tech requirements, budget, timeline, company info,
                    links, or anything relevant. Optional fields are there if you have them.
                  </p>

                  <ul className="space-y-2.5 mb-5">
                    {inquiryWelcome.map((item) => (
                      <li key={item.label} className="flex items-center gap-2.5 text-sm text-zinc-300">
                        <span className="grid place-items-center w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/15 shrink-0">
                          <item.icon className="text-emerald-400" size={14} />
                        </span>
                        {item.label}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {highlights.map((h) => (
                      <span
                        key={h.label}
                        className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 bg-zinc-950/60 border border-zinc-800/70 rounded-full px-3 py-1.5"
                      >
                        <h.icon className="text-emerald-400" size={12} />
                        {h.label}
                      </span>
                    ))}
                  </div>

                  <div className="rounded-xl border border-zinc-800/70 bg-zinc-950/40 px-4 py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-0.5">Timezone</p>
                      <p className="text-sm text-zinc-300">{PERSONAL.timezone} · Dhaka</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-0.5">Delivery</p>
                      <p className="text-sm text-emerald-400 font-medium">Instant via Telegram</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {contactChannels.map((info, i) => {
                const card = (
                  <div className="group h-full rounded-2xl border border-zinc-800/80 bg-zinc-900/40 overflow-hidden transition-colors hover:border-emerald-500/25 hover:bg-emerald-500/[0.02]">
                    <div className={`h-0.5 w-full bg-gradient-to-r ${info.strip}`} />
                    <div className="p-4 flex items-center gap-3">
                      <span className={`grid place-items-center w-10 h-10 rounded-xl border shrink-0 ${info.iconBg}`}>
                        <info.icon className={info.accent} size={17} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-sm font-semibold text-zinc-100 flex items-center gap-1">
                          {info.title}
                          {info.href && (
                            <ArrowUpRight
                              size={12}
                              className="text-zinc-600 group-hover:text-emerald-400 transition-colors"
                            />
                          )}
                        </h3>
                        <p className="text-zinc-500 text-xs truncate group-hover:text-zinc-300 transition-colors">
                          {info.value}
                        </p>
                      </div>
                    </div>
                  </div>
                );

                return (
                  <Reveal key={info.title} delay={0.16 + i * 0.04} direction="left" className="min-w-0 h-full">
                    {info.href ? (
                      <a
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="block h-full"
                      >
                        {card}
                      </a>
                    ) : (
                      card
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Form */}
          <Reveal delay={0.12} direction="right" className="lg:col-span-7 min-w-0">
            <form
              ref={formRef}
              className="glow-card gradient-border rounded-3xl border border-zinc-800/80 bg-zinc-900/50 overflow-hidden"
              onSubmit={handleSubmit}
            >
              <div className="h-1 w-full bg-gradient-to-r from-emerald-500/40 via-teal-500/20 to-transparent" />

              <div className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-6 border-b border-zinc-800/70">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-emerald-400 mb-1.5">
                      Project inquiry form
                    </p>
                    <h3 className="font-display text-lg font-bold text-zinc-100">
                      Tell me everything I need to know
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 bg-zinc-950/60 px-3 py-1.5 rounded-full border border-zinc-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    * Required fields only
                  </span>
                </div>

                <div className="space-y-5">
                  {/* Inquiry type */}
                  <div>
                    <label htmlFor="inquiry_type" className="block text-xs font-medium text-zinc-400 mb-2">
                      Inquiry Type <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="inquiry_type"
                        name="inquiry_type"
                        required
                        defaultValue=""
                        className={`${selectBase} ${errors.inquiry_type ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/10' : ''}`}
                      >
                        <option value="" disabled>Select what you are reaching out about</option>
                        {INQUIRY_TYPES.map((t) => (
                          <option key={t.value} value={t.value}>{t.label}</option>
                        ))}
                      </select>
                    </div>
                    {errors.inquiry_type && <p className="mt-1.5 text-xs text-red-400">{errors.inquiry_type}</p>}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-medium text-zinc-400 mb-2">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        placeholder="John Doe"
                        className={`${inputBase} ${errors.name ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/10' : ''}`}
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-zinc-400 mb-2">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        className={`${inputBase} ${errors.email ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/10' : ''}`}
                      />
                      {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="company" className="block text-xs font-medium text-zinc-400 mb-2">
                        Company / Organization
                        <span className="text-zinc-600 font-normal ml-1">(optional)</span>
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        placeholder="Your company or team name"
                        className={inputBase}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-zinc-400 mb-2">
                        Phone / WhatsApp
                        <span className="text-zinc-600 font-normal ml-1">(optional)</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+880 1XXX-XXXXXX"
                        className={`${inputBase} ${errors.phone ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/10' : ''}`}
                      />
                      {errors.phone && <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="budget" className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-2">
                        <DollarSign size={12} className="text-zinc-500" />
                        Budget Range
                        <span className="text-zinc-600 font-normal">(optional)</span>
                      </label>
                      <input
                        id="budget"
                        name="budget"
                        type="text"
                        placeholder="e.g. $500–$2,000 or negotiable"
                        className={inputBase}
                      />
                    </div>
                    <div>
                      <label htmlFor="timeline" className="flex items-center gap-1.5 text-xs font-medium text-zinc-400 mb-2">
                        <Calendar size={12} className="text-zinc-500" />
                        Timeline
                        <span className="text-zinc-600 font-normal">(optional)</span>
                      </label>
                      <input
                        id="timeline"
                        name="timeline"
                        type="text"
                        placeholder="e.g. 2 weeks, ASAP, flexible"
                        className={inputBase}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-medium text-zinc-400 mb-2">
                      Subject
                      <span className="text-zinc-600 font-normal ml-1">(optional)</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      placeholder="Brief summary of your inquiry"
                      className={inputBase}
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-zinc-400 mb-2">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      minLength={10}
                      placeholder={`Describe your inquiry in detail. You can include:\n• Project goals & features\n• Tech stack preferences\n• Reference links or documents\n• Team size & your role\n• Any questions or concerns`}
                      className={`${inputBase} resize-y min-h-[140px] ${errors.message ? 'border-red-500/50 focus:border-red-500/50 focus:ring-red-500/10' : ''}`}
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
                    <p className="mt-2 text-[11px] text-zinc-600 leading-relaxed">
                      Share as much or as little as you like — optional fields help me respond faster with accurate quotes and timelines.
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-zinc-800/70 flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-primary w-full sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {sending ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending to Telegram...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Submit Inquiry
                      </>
                    )}
                  </button>

                  {status === 'success' && (
                    <div className="inline-flex items-center gap-2 text-sm text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-2.5">
                      <CheckCircle2 size={16} className="shrink-0" />
                      <span>Inquiry received — I&apos;ll get back to you within 24 hours.</span>
                    </div>
                  )}
                  {status === 'error' && (
                    <div className="inline-flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5">
                      <AlertCircle size={16} className="shrink-0" />
                      <span>Delivery failed. Please email {PERSONAL.email} directly.</span>
                    </div>
                  )}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
