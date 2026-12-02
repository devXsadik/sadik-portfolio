'use client';
import { useEffect, useState } from 'react';
import { api, savedMessage } from './api';
import { Button, Card, PageHead } from './AdminShell';
import { ImageField, Repeater, Tags, Text, TextArea, Toggle } from './fields';
import { useToast } from './Toast';
import { useEditorKeys } from './useEditor';

const SECTIONS = [
  { id: 'profile', label: 'Profile' },
  { id: 'hero', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'principles', label: 'How I work' },
  { id: 'socials', label: 'Links' },
  { id: 'contact', label: 'Contact' },
  { id: 'seo', label: 'SEO' },
];

const EMPHASIS_HINT = 'Wrap words in *asterisks* to set them in the italic accent style.';

export default function SiteEditor() {
  const toast = useToast();
  const [site, setSite] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [active, setActive] = useState('profile');

  useEffect(() => {
    api('/site').then(setSite).catch((e) => setError(e.message));
  }, []);

  // Highlight the section currently in view in the side menu.
  useEffect(() => {
    if (!site) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-30% 0px -60% 0px' }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [site]);

  const patch = (section, value) => {
    setSite((s) => ({ ...s, [section]: typeof value === 'function' ? value(s[section]) : value }));
    setDirty(true);
  };
  const field = (section, key) => (v) => patch(section, (prev) => ({ ...prev, [key]: v }));

  const save = async () => {
    if (saving || !site) return;
    setSaving(true);
    try {
      const r = await api('/site', { method: 'PUT', body: site });
      setDirty(false);
      toast(savedMessage(r));
    } catch (e) {
      toast(e.message, 'error');
    } finally {
      setSaving(false);
    }
  };
  useEditorKeys({ dirty, onSave: save });

  if (error) return <p className="mx-auto max-w-5xl px-5 py-10 text-accent md:px-8">{error}</p>;
  if (!site) return <p className="mx-auto max-w-5xl px-5 py-10 text-sm text-muted md:px-8">Loading…</p>;

  const { profile = {}, hero = {}, about = {}, contact = {}, seo = {} } = site;

  return (
    <>
      <PageHead
        title="Site content"
        desc={dirty ? 'You have unsaved changes.' : 'Everything outside projects and posts.'}
        actions={
          <Button onClick={save} disabled={saving || !dirty}>
            {saving ? 'Saving…' : dirty ? 'Save changes' : 'Saved'}
          </Button>
        }
      />
      <div className="mx-auto grid max-w-5xl gap-8 px-5 py-8 md:px-8 lg:grid-cols-[160px_1fr]">
        <nav className="hidden lg:block" aria-label="Sections">
          <ul className="sticky top-28 space-y-0.5 text-sm">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={`block rounded-md px-3 py-1.5 transition-colors ${active === s.id ? 'bg-raised text-fg' : 'text-muted hover:text-fg'}`}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-6">
          <Section id="profile" title="Profile" desc="Your name, photo and availability, used across the whole site.">
            <div className="grid gap-4 sm:grid-cols-2">
              <Text label="Full name" value={profile.name} onChange={field('profile', 'name')} />
              <Text label="Short name" hint="Logo and footer wordmark" value={profile.shortName} onChange={field('profile', 'shortName')} />
              <Text label="Role" value={profile.role} onChange={field('profile', 'role')} />
              <Text label="Location" value={profile.location} onChange={field('profile', 'location')} />
              <Text label="Email" type="email" value={profile.email} onChange={field('profile', 'email')} />
              <Text label="Time zone" hint="IANA name, e.g. Asia/Dhaka" value={profile.timezone} onChange={field('profile', 'timezone')} />
              <Text label="Résumé link" placeholder="/resume.html or https://…" value={profile.resumeUrl} onChange={field('profile', 'resumeUrl')} />
            </div>
            <Toggle label="Available for work" hint="Shows the orange dot and availability line" checked={profile.available} onChange={field('profile', 'available')} />
            <Text label="Availability line" value={profile.availability} onChange={field('profile', 'availability')} />
            <ImageField label="Photo" hint="Portrait, about 4:5. Used in the intro." value={profile.photo} onChange={field('profile', 'photo')} />
          </Section>

          <Section id="hero" title="Intro" desc="The first thing visitors read.">
            <Text label="Small line above the headline" value={hero.eyebrow} onChange={field('hero', 'eyebrow')} />
            <TextArea label="Headline" hint={EMPHASIS_HINT} rows={2} value={hero.headline} onChange={field('hero', 'headline')} />
            <TextArea label="Introduction" rows={3} value={hero.intro} onChange={field('hero', 'intro')} />
          </Section>

          <Section id="about" title="About" desc="Your story, in a few short paragraphs.">
            <TextArea label="Heading" hint={EMPHASIS_HINT} rows={2} value={about.heading} onChange={field('about', 'heading')} />
            <TextArea label="Body" hint="Leave an empty line between paragraphs." rows={10} value={about.body} onChange={field('about', 'body')} />
            <Repeater
              label="Quick facts"
              items={about.facts || []}
              onChange={field('about', 'facts')}
              blank={{ label: '', value: '' }}
              itemLabel={(f) => f.label}
              render={(f, set) => (
                <div className="grid gap-3 sm:grid-cols-[1fr_2fr]">
                  <Text label="Label" value={f.label} onChange={(v) => set({ label: v })} />
                  <Text label="Value" value={f.value} onChange={(v) => set({ value: v })} />
                </div>
              )}
            />
          </Section>

          <Section id="experience" title="Experience" desc="Your path so far, newest first.">
            <Repeater
              items={site.experience || []}
              onChange={(v) => patch('experience', v)}
              blank={{ period: '', title: '', org: '', description: '', tags: [] }}
              itemLabel={(x) => [x.period, x.title].filter(Boolean).join(' · ')}
              render={(x, set) => (
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-[120px_1fr]">
                    <Text label="When" placeholder="2026" value={x.period} onChange={(v) => set({ period: v })} />
                    <Text label="Title" value={x.title} onChange={(v) => set({ title: v })} />
                  </div>
                  <Text label="Organisation" value={x.org} onChange={(v) => set({ org: v })} />
                  <TextArea label="What you did" rows={3} value={x.description} onChange={(v) => set({ description: v })} />
                  <Tags label="Tags" value={x.tags} onChange={(v) => set({ tags: v })} />
                </div>
              )}
            />
          </Section>

          <Section id="skills" title="Skills" desc="Grouped lists. The first dozen also scroll across the homepage.">
            <Repeater
              items={site.skills || []}
              onChange={(v) => patch('skills', v)}
              blank={{ group: '', items: [] }}
              itemLabel={(g) => g.group}
              render={(g, set) => (
                <div className="space-y-3">
                  <Text label="Group" value={g.group} onChange={(v) => set({ group: v })} />
                  <Tags label="Skills" value={g.items} onChange={(v) => set({ items: v })} />
                </div>
              )}
            />
          </Section>

          <Section id="principles" title="How I work" desc="Three short promises shown under your experience.">
            <Repeater
              items={site.principles || []}
              onChange={(v) => patch('principles', v)}
              blank={{ title: '', text: '' }}
              itemLabel={(p) => p.title}
              render={(p, set) => (
                <div className="space-y-3">
                  <Text label="Title" value={p.title} onChange={(v) => set({ title: v })} />
                  <TextArea label="Text" rows={2} value={p.text} onChange={(v) => set({ text: v })} />
                </div>
              )}
            />
          </Section>

          <Section id="socials" title="Links" desc="Shown in the footer and used for search engines.">
            <Repeater
              items={site.socials || []}
              onChange={(v) => patch('socials', v)}
              blank={{ label: '', url: 'https://', handle: '' }}
              itemLabel={(s) => s.label}
              render={(s, set) => (
                <div className="grid gap-3 sm:grid-cols-3">
                  <Text label="Name" placeholder="GitHub" value={s.label} onChange={(v) => set({ label: v })} />
                  <Text label="URL" value={s.url} onChange={(v) => set({ url: v })} />
                  <Text label="Handle" placeholder="@username" value={s.handle} onChange={(v) => set({ handle: v })} />
                </div>
              )}
            />
          </Section>

          <Section id="contact" title="Contact" desc="The closing section of the homepage.">
            <TextArea label="Heading" hint={EMPHASIS_HINT} rows={2} value={contact.heading} onChange={field('contact', 'heading')} />
            <TextArea label="Text" rows={2} value={contact.text} onChange={field('contact', 'text')} />
          </Section>

          <Section id="seo" title="SEO and sharing" desc="How the site appears on Google and in link previews.">
            <Text label="Page title" value={seo.title} onChange={field('seo', 'title')} />
            <TextArea
              label="Description"
              hint={`${(seo.description || '').length} / 160 characters`}
              rows={2}
              value={seo.description}
              onChange={field('seo', 'description')}
            />
            <Text label="Site URL" value={seo.url} onChange={field('seo', 'url')} />
            <ImageField label="Share image" hint="1200 × 630 px" value={seo.ogImage} onChange={field('seo', 'ogImage')} />
            <SearchPreview title={seo.title} url={seo.url} description={seo.description} />
          </Section>
        </div>
      </div>
    </>
  );
}

function Section({ id, title, desc, children }) {
  return (
    <div id={id} className="scroll-mt-28">
      <Card title={title} desc={desc}>
        {children}
      </Card>
    </div>
  );
}

function SearchPreview({ title, url, description }) {
  return (
    <div className="rounded-lg border border-line p-4">
      <p className="mb-2 text-[11px] uppercase tracking-wider text-muted">Google preview</p>
      <p className="truncate text-xs text-soft">{(url || '').replace(/^https?:\/\//, '')}</p>
      <p className="mt-0.5 truncate text-lg text-[#1a0dab] dark:text-[#8ab4f8]">{title}</p>
      <p className="line-clamp-2 text-sm text-soft">{description}</p>
    </div>
  );
}
