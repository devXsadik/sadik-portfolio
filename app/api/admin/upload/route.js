import { deleteUpload, listUploads, saveUpload } from '@/lib/admin-content';
import { fail, ok, sameOrigin } from '../_util';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return ok(await listUploads());
  } catch (e) {
    return fail(e, 500);
  }
}

export async function DELETE(req) {
  if (!sameOrigin(req)) return fail('Bad origin', 403);
  try {
    return ok(await deleteUpload((await req.json()).url));
  } catch (e) {
    return fail(e);
  }
}

export async function POST(req) {
  if (!sameOrigin(req)) return fail('Bad origin', 403);
  try {
    const form = await req.formData();
    const file = form.get('file');
    if (!file || typeof file === 'string') return fail('No file received');
    return ok(await saveUpload(file));
  } catch (e) {
    return fail(e);
  }
}
