import { deleteEntry, getEntry, saveEntry } from '@/lib/admin-content';
import { checkCollection, fail, ok, sameOrigin } from '../../_util';

export const dynamic = 'force-dynamic';

export async function GET(_req, { params }) {
  const { collection, slug } = await params;
  try {
    checkCollection(collection);
    const entry = await getEntry(collection, slug);
    return entry ? ok(entry) : fail('Not found', 404);
  } catch (e) {
    return fail(e, e.status || 500);
  }
}

export async function PUT(req, { params }) {
  const { collection, slug: previousSlug } = await params;
  if (!sameOrigin(req)) return fail('Bad origin', 403);
  try {
    checkCollection(collection);
    const { slug, data, body } = await req.json();
    return ok(await saveEntry(collection, { slug: slug || previousSlug, previousSlug, data, body }));
  } catch (e) {
    return fail(e, e.status || 400);
  }
}

export async function DELETE(req, { params }) {
  const { collection, slug } = await params;
  if (!sameOrigin(req)) return fail('Bad origin', 403);
  try {
    checkCollection(collection);
    return ok(await deleteEntry(collection, slug));
  } catch (e) {
    return fail(e, e.status || 400);
  }
}
