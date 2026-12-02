import { saveUpload } from '@/lib/admin-content';
import { fail, ok, sameOrigin } from '../_util';

export const dynamic = 'force-dynamic';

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
