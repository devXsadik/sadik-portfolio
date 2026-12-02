import { getSiteData, saveSiteData } from '@/lib/admin-content';
import { fail, ok, sameOrigin } from '../_util';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return ok(await getSiteData());
  } catch (e) {
    return fail(e, 500);
  }
}

export async function PUT(req) {
  if (!sameOrigin(req)) return fail('Bad origin', 403);
  try {
    const data = await req.json();
    return ok(await saveSiteData(data));
  } catch (e) {
    return fail(e);
  }
}
