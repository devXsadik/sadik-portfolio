// Content operations used by the admin API. Server only.
import matter from 'gray-matter';
import { commit, listDir, readText } from './storage';
import { parseEntry } from './content';
import { siteProblem, withDefaults } from './site-defaults';

export const COLLECTIONS = {
  projects: {
    label: 'Project',
    fields: ['title', 'summary', 'year', 'role', 'context', 'category', 'tech', 'cover', 'github', 'live', 'featured', 'order', 'status'],
  },
  posts: {
    label: 'Post',
    fields: ['title', 'excerpt', 'date', 'tags', 'cover', 'featured', 'status'],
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
  return withDefaults(raw ? JSON.parse(raw) : {});
}

// Takes only the groups that changed, so two open tabs don't undo each other.
export async function saveSiteData(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid site data');
  const next = { ...(await getSiteData()), ...data };
  const problem = siteProblem(next);
  if (problem) throw new Error(problem);
  return commit({
    files: [{ path: 'content/site.json', content: `${JSON.stringify(next, null, 2)}\n` }],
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

// Saves a new order for every project as one change.
export async function reorderEntries(collection, slugs) {
  if (collection !== 'projects') throw new Error('Posts are ordered by date.');
  if (!Array.isArray(slugs) || slugs.some((s) => !SLUG_RE.test(s)) || new Set(slugs).size !== slugs.length) throw new Error('Invalid order');
  const files = [];
  await Promise.all(
    slugs.map(async (slug, i) => {
      const raw = await readText(file(collection, slug));
      if (!raw) throw new Error(`Not found: ${slug}`);
      const { data, content } = matter(raw);
      if (data.order === i + 1) return;
      files.push({ path: file(collection, slug), content: matter.stringify(content, { ...data, order: i + 1 }) });
    })
  );
  if (!files.length) return { mode: 'unchanged' };
  return commit({ files, message: `content: reorder ${collection}` });
}

// ─── Uploads ──────────────────────────────────────────────────
const UPLOAD_RE = /^[a-z0-9][a-z0-9-]*\.(png|jpe?g|webp|gif|avif|pdf)$/;

export async function listUploads() {
  return (await listDir('public/uploads')).filter((n) => UPLOAD_RE.test(n)).sort().reverse().map((n) => `/uploads/${n}`);
}

export async function deleteUpload(url) {
  const name = String(url || '').replace(/^\/uploads\//, '');
  if (!UPLOAD_RE.test(name)) throw new Error('Not found');
  // Deleting a picture that is still on a page would leave a hole in it.
  const sources = ['content/site.json'];
  for (const c of Object.keys(COLLECTIONS)) {
    for (const n of await listDir(dir(c))) sources.push(`${dir(c)}/${n}`);
  }
  const texts = await Promise.all(sources.map(readText));
  const used = sources.find((_, i) => texts[i]?.includes(`/uploads/${name}`));
  if (used) throw new Error(`Still used in ${used}. Remove it there first.`);
  return commit({ deletes: [`public/uploads/${name}`], message: `content: delete upload ${name}` });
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
