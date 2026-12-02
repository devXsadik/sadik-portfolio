import { storageInfo } from '@/lib/storage';
import { passwordMode, totpEnabled } from '@/lib/password';
import { SESSION_HOURS } from '@/lib/auth';
import { ok } from '../_util';

export const dynamic = 'force-dynamic';

export async function GET() {
  const secret = process.env.ADMIN_SECRET || '';
  return ok({
    ...storageInfo(),
    security: {
      password: passwordMode(), // 'scrypt' | 'plain' | 'none'
      twoFactor: totpEnabled(),
      strongSecret: secret.length >= 32,
      sessionHours: SESSION_HOURS,
      production: process.env.NODE_ENV === 'production',
    },
  });
}
