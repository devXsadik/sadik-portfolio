// Read-only access to the site's content for the public pages.
// Content lives in /content as JSON (site settings) and Markdown files with
// front matter (projects and blog posts). Pages are built statically from it.
import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { withDefaults } from './site-defaults';

const ROOT = path.join(process.cwd(), 'content');

export const COLLECTIONS = {
  projects: 'projects',
  posts: 'posts',
};

export async function getSite() {
  const raw = await fs.readFile(path.join(ROOT, 'site.json'), 'utf8');
  return withDefaults(JSON.parse(raw));
}

export function parseEntry(slug, raw) {
  const { data, content } = matter(raw);
  return { ...normalize(data), slug, body: content.trim() };
}

function normalize(data) {
  const out = { ...data };
  // YAML turns unquoted dates into Date objects; keep plain strings.
  for (const [k, v] of Object.entries(out)) {
    if (v instanceof Date) out[k] = v.toISOString().slice(0, 10);
  }
  if (out.tech && !Array.isArray(out.tech)) out.tech = [String(out.tech)];
  if (out.tags && !Array.isArray(out.tags)) out.tags = [String(out.tags)];
  return out;
}

async function readCollection(name) {
  const dir = path.join(ROOT, name);
  let files = [];
  try {
    files = await fs.readdir(dir);
  } catch {
    return [];
  }
  const entries = await Promise.all(
    files
      .filter((f) => f.endsWith('.md'))
      .map(async (f) => parseEntry(f.replace(/\.md$/, ''), await fs.readFile(path.join(dir, f), 'utf8')))
  );
  return entries.filter((e) => e.status !== 'draft');
}

export async function getProjects() {
  const list = await readCollection('projects');
  return list.sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || String(b.year).localeCompare(String(a.year)));
}

export async function getProject(slug) {
  return (await getProjects()).find((p) => p.slug === slug) ?? null;
}

export async function getPosts() {
  const list = await readCollection('posts');
  return list.sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

export async function getPost(slug) {
  return (await getPosts()).find((p) => p.slug === slug) ?? null;
}

export function readingTime(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

// A post for lists: reading time in, body out.
export function withMinutes({ body, ...p }) {
  return { ...p, minutes: readingTime(body) };
}
