import nodemailer from 'nodemailer';
import { SITE } from './site';
import type { Inquiry } from './db';

export const mailConfigured = () =>
  !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

const oneLine = (s: string) => s.replace(/[\r\n]+/g, ' ').slice(0, 120);

/** Emails the business a copy of every new inquiry. Returns false when SMTP isn't configured. */
export async function sendInquiryEmail(i: Inquiry): Promise<boolean> {
  if (!mailConfigured()) return false;

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 8000,
    socketTimeout: 8000,
  });

  await transporter.sendMail({
    from: `"${SITE.shortName} Website" <${process.env.SMTP_FROM || process.env.SMTP_USER}>`,
    to: process.env.NOTIFY_EMAIL || SITE.email,
    replyTo: i.email,
    subject: oneLine(`New inquiry: ${i.interest || 'General'} - ${i.name}`),
    text: [
      `Name: ${i.name}`,
      `Company: ${i.company || '-'}`,
      `Email: ${i.email}`,
      `Phone: ${i.phone || '-'}`,
      `Interested in: ${i.interest || '-'}`,
      '',
      i.message,
      '',
      `Received: ${i.createdAt}`,
    ].join('\n'),
  });
  return true;
}
