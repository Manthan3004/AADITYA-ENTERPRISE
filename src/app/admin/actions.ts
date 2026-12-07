'use server';

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { ADMIN_COOKIE, checkPassword, createSessionToken, isAdminSession, sessionCookieOptions } from '@/lib/auth';
import { STATUSES, setInquiryStatus, type InquiryStatus } from '@/lib/db';
import { clientIp, rateLimit } from '@/lib/rate-limit';

export async function loginAction(formData: FormData) {
  const ip = clientIp(await headers());
  if (!rateLimit(`login:${ip}`, 8, 15 * 60_000).ok) redirect('/admin?error=rate');

  if (!checkPassword(String(formData.get('password') || ''))) redirect('/admin?error=1');

  (await cookies()).set(ADMIN_COOKIE, createSessionToken(), sessionCookieOptions);
  redirect('/admin');
}

export async function logoutAction() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect('/admin');
}

export async function setStatusAction(formData: FormData) {
  if (!(await isAdminSession())) redirect('/admin');
  const id = String(formData.get('id') || '');
  const status = String(formData.get('status') || '') as InquiryStatus;
  if (id && STATUSES.includes(status)) await setInquiryStatus(id, status);
  redirect('/admin');
}
