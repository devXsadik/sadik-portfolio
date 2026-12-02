// Content operations used by the admin API. Server only.
import matter from 'gray-matter';
import { commit, listDir, readText } from './storage';
import { parseEntry } from './content';

export const COLLECTIONS = {
  projects: {
    label: 'Project',
    fields: ['title', 'summary', 'year', 'role', 'context', 'category', 'tech', 'cover', 'github', 'live', 'featured', 'order', 'status'],
  },
  posts: {
    label: 'Post',
    fields: ['title', 'excerpt', 'date', 'tags', 'cover', 'status'],
  },
};

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function slugify(s = '') {
  return s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

const dir = (c) => `content/${c}`;
const file = (c, slug) => `${dir(c)}/${slug}.md`;

export async function getSiteData() {
  const raw = await readText('content/site.json');
  return raw ? JSON.parse(raw) : {};
}

export async function saveSiteData(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid site data');
  return commit({
    files: [{ path: 'content/site.json', content: `${JSON.stringify(data, null, 2)}\n` }],
    message: 'content: update site settings',
  });
}

export async function listEntries(collection) {
  const names = (await listDir(dir(collection))).filter((n) => n.endsWith('.md'));
  const entries = await Promise.all(
    names.map(async (n) => {
      const slug = n.replace(/\.md$/, '');
      const raw = await readText(file(collection, slug));
      return raw ? parseEntry(slug, raw) : null;
    })
  );
  return entries.filter(Boolean).map(({ body, ...rest }) => ({ ...rest, words: body.split(/\s+/).filter(Boolean).length }));
}

export async function getEntry(collection, slug) {
  const raw = await readText(file(collection, slug));
  return raw ? parseEntry(slug, raw) : null;
}

function cleanData(collection, data) {
  const out = {};
  for (const key of COLLECTIONS[collection].fields) {
    let v = data[key];
    if (v === undefined || v === null) continue;
    if (Array.isArray(v)) v = v.map((x) => String(x).trim()).filter(Boolean);
    else if (typeof v === 'string') v = v.trim();
    if (key === 'order') v = Number(v) || 0;
    if (key === 'featured') v = Boolean(v);
    if (key === 'status') v = v === 'draft' ? 'draft' : 'published';
    if (v === '' && key !== 'cover') continue;
    out[key] = v;
  }
  if (!out.title) throw new Error('Title is required');
  return out;
}

export async function saveEntry(collection, { slug, previousSlug, data, body }) {
  if (!SLUG_RE.test(slug || '')) throw new Error('The URL slug can only use lowercase letters, numbers and dashes.');
  const isRename = previousSlug && previousSlug !== slug;
  const isNew = !previousSlug;
  if (isNew || isRename) {
    if (await readText(file(collection, slug))) throw new Error(`Something already uses the slug "${slug}".`);
  }
  const fm = cleanData(collection, data || {});
  const content = matter.stringify(`\n${(body || '').trim()}\n`, fm);
  const verb = isNew ? 'add' : 'update';
  return commit({
    files: [{ path: file(collection, slug), content }],
    deletes: isRename ? [file(collection, previousSlug)] : [],
    message: `content: ${verb} ${collection.replace(/s$/, '')} "${fm.title}"`,
  });
}

export async function deleteEntry(collection, slug) {
  const existing = await readText(file(collection, slug));
  if (!existing) throw new Error('Not found');
  return commit({ deletes: [file(collection, slug)], message: `content: delete ${collection.replace(/s$/, '')} ${slug}` });
}

const ALLOWED = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
  'application/pdf': 'pdf',
};
// Check the file's first bytes, not just the type the browser reports.
function looksLike(ext, b) {
  const hex = b.subarray(0, 12).toString('hex');
  const ascii = b.subarray(0, 12).toString('latin1');
  switch (ext) {
    case 'png': return hex.startsWith('89504e470d0a1a0a');
    case 'jpg': return hex.startsWith('ffd8ff');
    case 'gif': return ascii.startsWith('GIF8');
    case 'webp': return ascii.startsWith('RIFF') && ascii.slice(8, 12) === 'WEBP';
    case 'avif': return ascii.slice(4, 8) === 'ftyp';
    case 'pdf': return ascii.startsWith('%PDF-');
    default: return false;
  }
}

export const MAX_UPLOAD = 4 * 1024 * 1024; // Vercel functions accept ~4.5 MB bodies

export async function saveUpload(fileObj) {
  const ext = ALLOWED[fileObj.type];
  if (!ext) throw new Error('Only images (PNG, JPG, WebP, GIF, AVIF) and PDFs can be uploaded. SVG is blocked because it can carry scripts.');
  if (fileObj.size > MAX_UPLOAD) throw new Error('File is larger than 4 MB. Please compress it first.');
  const base = slugify(fileObj.name.replace(/\.[^.]+$/, '')) || 'file';
  const stamp = new Date().toISOString().slice(0, 10);
  const name = `${stamp}-${base}-${Math.random().toString(36).slice(2, 6)}.${ext}`;
  const buf = Buffer.from(await fileObj.arrayBuffer());
  if (!looksLike(ext, buf)) throw new Error('That file does not look like the type it claims to be.');
  const result = await commit({ files: [{ path: `public/uploads/${name}`, content: buf }], message: `content: upload ${name}` });
  return { ...result, url: `/uploads/${name}` };
}
