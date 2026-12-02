'use client';

export async function api(path, { method = 'GET', body, form } = {}) {
  const res = await fetch(`/api/admin${path}`, {
    method,
    headers: body ? { 'content-type': 'application/json' } : undefined,
    body: form || (body ? JSON.stringify(body) : undefined),
    cache: 'no-store',
  });
  if (res.status === 401) {
    window.location.href = `/admin/login?next=${encodeURIComponent(window.location.pathname)}`;
    throw new Error('Signed out');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export async function upload(file) {
  const form = new FormData();
  form.append('file', file);
  return api('/upload', { method: 'POST', form });
}

export function savedMessage(result) {
  return result?.mode === 'github'
    ? 'Saved and published. The live site updates in about a minute.'
    : 'Saved to your local files.';
}

// New uploads aren't part of the deployed site until it rebuilds, so the admin
// previews them through an authenticated route instead.
export const previewSrc = (src = '') => (src.startsWith('/uploads/') ? `/api/admin/media?p=${encodeURIComponent(src)}` : src);
export const previewHtml = (html = '') => html.replace(/src="\/uploads\//g, 'src="/api/admin/media?p=/uploads/');
