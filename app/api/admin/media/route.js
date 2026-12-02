import { readBinary } from '@/lib/storage';

export const dynamic = 'force-dynamic';

const TYPES = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif', avif: 'image/avif', pdf: 'application/pdf' };

// Serves files from /public/uploads straight from storage, so the admin can
// preview a new upload before the site has redeployed.
export async function GET(req) {
  const p = new URL(req.url).searchParams.get('p') || '';
  const m = p.match(/^\/uploads\/([a-z0-9][a-z0-9-]*\.([a-z0-9]+))$/);
  if (!m || !TYPES[m[2]]) return new Response('Not found', { status: 404 });
  const buf = await readBinary(`public/uploads/${m[1]}`);
  if (!buf) return new Response('Not found', { status: 404 });
  return new Response(buf, {
    headers: {
      'content-type': TYPES[m[2]],
      'cache-control': 'private, max-age=300',
      'x-content-type-options': 'nosniff',
      'content-security-policy': "default-src 'none'; sandbox",
    },
  });
}
