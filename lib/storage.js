// Where the admin panel reads and writes content.
//
// - "github": production on Vercel. Reads the latest files from the repo and
//   saves by committing to it; Vercel picks up the commit and redeploys.
// - "local":  development. Reads and writes the files on disk directly.
import fs from 'node:fs/promises';
import path from 'node:path';

const API = 'https://api.github.com';

export function storageInfo() {
  const github = Boolean(process.env.GITHUB_TOKEN && process.env.GITHUB_REPO);
  return {
    mode: github ? 'github' : 'local',
    repo: process.env.GITHUB_REPO || null,
    // A Vercel preview saves to its own branch, so trying the admin on a
    // preview link never touches the live site.
    branch:
      (process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_GIT_COMMIT_REF) ||
      process.env.GITHUB_BRANCH ||
      'main',
    // On Vercel without a token there is nowhere to save to.
    writable: github || !process.env.VERCEL,
  };
}

function gh(pathname, init = {}) {
  const { repo } = storageInfo();
  return fetch(`${API}/repos/${repo}${pathname}`, {
    ...init,
    cache: 'no-store',
    headers: {
      authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      accept: 'application/vnd.github+json',
      'x-github-api-version': '2022-11-28',
      ...(init.body ? { 'content-type': 'application/json' } : {}),
      ...init.headers,
    },
  });
}

async function ghJson(pathname, init) {
  const res = await gh(pathname, init);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub ${res.status}: ${text.slice(0, 200)}`);
  }
  return res.json();
}

const abs = (p) => path.join(process.cwd(), p);

export async function readText(p) {
  const { mode, branch } = storageInfo();
  if (mode === 'github') {
    const res = await gh(`/contents/${p}?ref=${encodeURIComponent(branch)}`, { headers: { accept: 'application/vnd.github.raw+json' } });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`GitHub ${res.status} reading ${p}`);
    return res.text();
  }
  try {
    return await fs.readFile(abs(p), 'utf8');
  } catch (e) {
    if (e.code === 'ENOENT') return null;
    throw e;
  }
}

export async function listDir(p) {
  const { mode, branch } = storageInfo();
  if (mode === 'github') {
    const res = await gh(`/contents/${p}?ref=${encodeURIComponent(branch)}`);
    if (res.status === 404) return [];
    if (!res.ok) throw new Error(`GitHub ${res.status} listing ${p}`);
    const items = await res.json();
    return items.filter((i) => i.type === 'file').map((i) => i.name);
  }
  try {
    return (await fs.readdir(abs(p))).filter((n) => !n.startsWith('.'));
  } catch (e) {
    if (e.code === 'ENOENT') return [];
    throw e;
  }
}

/**
 * Write several files (and delete others) as one change.
 * files: [{ path, content: string | Buffer }]
 */
export async function commit({ files = [], deletes = [], message }) {
  const info = storageInfo();
  if (!info.writable) {
    throw new Error('Saving is not set up. Add GITHUB_TOKEN and GITHUB_REPO in your Vercel environment variables.');
  }

  if (info.mode === 'local') {
    for (const f of files) {
      await fs.mkdir(path.dirname(abs(f.path)), { recursive: true });
      // Swap the file in whole, so a page never reads it half written.
      const tmp = `${abs(f.path)}.${process.pid}-${Date.now()}.tmp`;
      await fs.writeFile(tmp, f.content);
      await fs.rename(tmp, abs(f.path));
    }
    for (const d of deletes) await fs.rm(abs(d), { force: true });
    return { mode: 'local' };
  }

  const ref = await ghJson(`/git/ref/heads/${encodeURIComponent(info.branch)}`);
  const parent = await ghJson(`/git/commits/${ref.object.sha}`);

  const tree = [];
  for (const f of files) {
    const buf = Buffer.isBuffer(f.content) ? f.content : Buffer.from(f.content, 'utf8');
    const blob = await ghJson('/git/blobs', { method: 'POST', body: JSON.stringify({ content: buf.toString('base64'), encoding: 'base64' }) });
    tree.push({ path: f.path, mode: '100644', type: 'blob', sha: blob.sha });
  }
  for (const d of deletes) tree.push({ path: d, mode: '100644', type: 'blob', sha: null });

  const newTree = await ghJson('/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: parent.tree.sha, tree }) });
  const newCommit = await ghJson('/git/commits', {
    method: 'POST',
    body: JSON.stringify({ message: `${message}\n\nPublished from the admin panel.`, tree: newTree.sha, parents: [parent.sha] }),
  });
  await ghJson(`/git/refs/heads/${encodeURIComponent(info.branch)}`, { method: 'PATCH', body: JSON.stringify({ sha: newCommit.sha }) });
  return { mode: 'github', sha: newCommit.sha, url: `https://github.com/${info.repo}/commit/${newCommit.sha}` };
}

// Latest content changes, newest first. In GitHub mode the commit history
// doubles as an audit log of everything published from the admin.
export async function recentChanges(limit = 8) {
  const info = storageInfo();
  if (info.mode !== 'github') return { mode: info.mode, items: [] };
  const commits = await ghJson(`/commits?sha=${encodeURIComponent(info.branch)}&path=content&per_page=${limit}`);
  return {
    mode: 'github',
    items: commits.map((c) => ({
      sha: c.sha.slice(0, 7),
      message: c.commit.message.split('\n')[0],
      date: c.commit.author?.date,
      url: c.html_url,
    })),
  };
}

export async function readBinary(p) {
  const { mode, branch } = storageInfo();
  if (mode === 'github') {
    const res = await gh(`/contents/${p}?ref=${encodeURIComponent(branch)}`, { headers: { accept: 'application/vnd.github.raw+json' } });
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`GitHub ${res.status} reading ${p}`);
    return Buffer.from(await res.arrayBuffer());
  }
  try {
    return await fs.readFile(abs(p));
  } catch (e) {
    if (e.code === 'ENOENT') return null;
    throw e;
  }
}
