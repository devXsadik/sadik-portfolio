import fs from 'node:fs/promises';
import path from 'node:path';

// "PDF, 145 KB" for a file in /public; null when its size isn't known.
export async function fileInfo(url = '') {
  const clean = url.split(/[?#]/)[0];
  if (!clean.startsWith('/') || clean.startsWith('//')) return null;
  const root = path.join(process.cwd(), 'public');
  const file = path.join(root, path.normalize(clean));
  if (!file.startsWith(root + path.sep)) return null;
  try {
    const { size } = await fs.stat(file);
    const amount = size < 1048576 ? `${Math.max(1, Math.round(size / 1024))} KB` : `${(size / 1048576).toFixed(1)} MB`;
    return `${path.extname(file).slice(1).toUpperCase()}, ${amount}`;
  } catch {
    return null;
  }
}
