'use client';

import { useState, type FormEvent } from 'react';

const OPTIONS = [
  'Electrical Insulation Sheets - Class A (2 mm / 3.3 kV)',
  'Electrical Insulation Sheets - Class B (2.5 mm / 11 kV)',
  'Electrical Insulation Sheets - Class C (3 mm / 33 kV)',
  'Rubber Sheets',
  'Gland Packing',
  'Flexible Rubber Hoses',
  'Other',
];

type Status = { state: '' | 'success' | 'error'; text: string };

export default function InquiryForm({ defaultInterest }: { defaultInterest?: string }) {
  const [status, setStatus] = useState<Status>({ state: '', text: '' });
  const [pending, setPending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    if (!String(data.name).trim() || !String(data.email).trim() || !String(data.message).trim()) {
      setStatus({ state: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    setPending(true);
    setStatus({ state: '', text: 'Submitting your inquiry...' });

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => null);

      if (res.ok && json?.ok) {
        setStatus({
          state: 'success',
          text: `Thank you, ${String(data.name).trim()}! Your inquiry has been received. Our team will get back to you shortly.`,
        });
        form.reset();
      } else {
        const fieldMsgs = json?.errors ? (Object.values(json.errors).flat() as string[]) : [];
        setStatus({
          state: 'error',
          text: fieldMsgs[0] || json?.message || 'Could not send your inquiry. Please call us directly.',
        });
      }
    } catch {
      setStatus({ state: 'error', text: 'Network problem. Please try again or call us directly.' });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="inquiry-form" onSubmit={onSubmit} noValidate>
      <h3>Inquiry Form</h3>
      <label>
        Name
        <input type="text" name="name" required autoComplete="name" maxLength={100} />
      </label>
      <label>
        Company
        <input type="text" name="company" autoComplete="organization" maxLength={150} />
      </label>
      <label>
        Email
        <input type="email" name="email" required autoComplete="email" maxLength={200} />
      </label>
      <label>
        Phone
        <input type="tel" name="phone" autoComplete="tel" maxLength={30} />
      </label>
      <label>
        Product Interest
        <select name="interest" defaultValue={defaultInterest && OPTIONS.includes(defaultInterest) ? defaultInterest : OPTIONS[0]}>
          {OPTIONS.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <label>
        Message
        <textarea name="message" rows={4} required maxLength={3000} />
      </label>
      {/* Honeypot: hidden from people, tempting to bots */}
      <label className="hp-field" aria-hidden="true">
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <button className="btn btn-primary" type="submit" disabled={pending}>
        {pending ? 'Sending...' : 'Send Inquiry'}
      </button>
      <p className="form-message" aria-live="polite" data-state={status.state || undefined}>
        {status.text}
      </p>
    </form>
  );
}
