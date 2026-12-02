import { recentChanges } from '@/lib/storage';
import { fail, ok } from '../_util';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return ok(await recentChanges());
  } catch (e) {
    return fail(e, 500);
  }
}
