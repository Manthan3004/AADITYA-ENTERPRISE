import { cookies } from 'next/headers';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const ADMIN_COOKIE = 'ae_admin';
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

export const adminEnabled = () => (process.env.ADMIN_PASSWORD || '').length >= 8;

const secret = () => process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || '';
const sign = (payload: string) => createHmac('sha256', secret()).update(payload).digest('hex');

function safeEqual(a: string, b: string) {
  const ha = createHash('sha256').update(a).digest();
  const hb = createHash('sha256').update(b).digest();
  return timingSafeEqual(ha, hb);
}

export const checkPassword = (input: string) =>
  adminEnabled() && safeEqual(input, process.env.ADMIN_PASSWORD as string);

export function createSessionToken() {
  const exp = String(Date.now() + SESSION_MS);
  return `${exp}.${sign(exp)}`;
}

function verifyToken(token?: string) {
  if (!adminEnabled() || !token) return false;
  const [exp, sig] = token.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return safeEqual(sig, sign(exp));
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: SESSION_MS / 1000,
};

export async function isAdminSession() {
  return verifyToken((await cookies()).get(ADMIN_COOKIE)?.value);
}

/** For Postman / scripts: `Authorization: Bearer <ADMIN_PASSWORD>` */
export function hasAdminBearer(req: Request) {
  const h = req.headers.get('authorization') || '';
  return adminEnabled() && h.startsWith('Bearer ') && safeEqual(h.slice(7), process.env.ADMIN_PASSWORD as string);
}
