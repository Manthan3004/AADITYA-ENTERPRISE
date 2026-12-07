import { NextResponse } from 'next/server';
import { z } from 'zod';
import { inquirySchema } from '@/lib/validation';
import { createInquiry, listInquiries } from '@/lib/db';
import { sendInquiryEmail } from '@/lib/mailer';
import { clientIp, rateLimit } from '@/lib/rate-limit';
import { hasAdminBearer, isAdminSession } from '@/lib/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BODY = 20_000; // bytes

/** POST /api/inquiries  - public: the website's inquiry form */
export async function POST(req: Request) {
  const ip = clientIp(req.headers);

  const limit = rateLimit(`inquiry:${ip}`, 5, 10 * 60_000);
  if (!limit.ok) {
    return NextResponse.json(
      { ok: false, message: 'Too many requests. Please try again in a few minutes or call us directly.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } },
    );
  }

  let raw: unknown;
  try {
    const text = await req.text();
    if (text.length > MAX_BODY) throw new Error('too large');
    raw = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid request.' }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: 'Please check the form and try again.', errors: z.flattenError(parsed.error).fieldErrors },
      { status: 400 },
    );
  }

  const { website, ...data } = parsed.data;

  // Honeypot tripped: pretend success so bots learn nothing, but store nothing.
  if (website) return NextResponse.json({ ok: true }, { status: 201 });

  let inquiry;
  try {
    inquiry = await createInquiry({ ...data, ip });
  } catch (err) {
    console.error('[inquiries] save failed:', err);
    return NextResponse.json(
      { ok: false, message: 'Sorry, we could not save your inquiry. Please call us on 7777966467.' },
      { status: 500 },
    );
  }

  // Email is a bonus: the inquiry is already safely stored, so a mail failure must not fail the request.
  try {
    await sendInquiryEmail(inquiry);
  } catch (err) {
    console.error('[inquiries] email failed:', err);
  }

  return NextResponse.json({ ok: true, id: inquiry.id }, { status: 201 });
}

/** GET /api/inquiries - admin only (login cookie or `Authorization: Bearer <ADMIN_PASSWORD>`) */
export async function GET(req: Request) {
  if (!hasAdminBearer(req) && !(await isAdminSession())) {
    return NextResponse.json({ ok: false, message: 'Unauthorized' }, { status: 401 });
  }
  const inquiries = await listInquiries();
  return NextResponse.json({ ok: true, count: inquiries.length, inquiries }, { headers: { 'Cache-Control': 'no-store' } });
}
