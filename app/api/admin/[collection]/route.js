import { listEntries, saveEntry } from '@/lib/admin-content';
import { checkCollection, fail, ok, sameOrigin } from '../_util';

export const dynamic = 'force-dynamic';

export async function GET(_req, { params }) {
  const { collection } = await params;
  try {
    checkCollection(collection);
    return ok(await listEntries(collection));
  } catch (e) {
    return fail(e, e.status || 500);
  }
}

export async function POST(req, { params }) {
  const { collection } = await params;
  if (!sameOrigin(req)) return fail('Bad origin', 403);
  try {
    checkCollection(collection);
    const { slug, data, body } = await req.json();
    return ok(await saveEntry(collection, { slug, data, body }));
  } catch (e) {
    return fail(e, e.status || 400);
  }
}
