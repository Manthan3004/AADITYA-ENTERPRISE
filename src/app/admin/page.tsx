import type { Metadata } from 'next';
import { adminEnabled, isAdminSession } from '@/lib/auth';
import { listInquiries, STATUSES, usingPostgres } from '@/lib/db';
import { loginAction, logoutAction, setStatusAction } from './actions';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false, nocache: true },
};
export const dynamic = 'force-dynamic';

const fmt = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;

  if (!adminEnabled()) {
    return (
      <main className="admin-wrap">
        <div className="admin-card">
          <h1>Admin</h1>
          <p>Set <code>ADMIN_PASSWORD</code> (at least 8 characters) in your environment to enable the inquiry dashboard.</p>
        </div>
      </main>
    );
  }

  if (!(await isAdminSession())) {
    return (
      <main className="admin-wrap">
        <form action={loginAction} className="admin-card admin-login">
          <h1>Admin Login</h1>
          <label>
            Password
            <input type="password" name="password" required autoFocus autoComplete="current-password" />
          </label>
          {error && (
            <p className="form-message" data-state="error">
              {error === 'rate' ? 'Too many attempts. Try again later.' : 'Incorrect password.'}
            </p>
          )}
          <button className="btn btn-primary" type="submit">Sign in</button>
        </form>
      </main>
    );
  }

  const inquiries = await listInquiries();

  return (
    <main className="admin-wrap">
      <div className="admin-head">
        <div>
          <h1>Inquiries ({inquiries.length})</h1>
          <p>Storage: {usingPostgres() ? 'PostgreSQL' : 'local JSON file (set DATABASE_URL for production)'}</p>
        </div>
        <form action={logoutAction}>
          <button className="btn btn-secondary admin-logout" type="submit">Log out</button>
        </form>
      </div>

      {inquiries.length === 0 ? (
        <div className="admin-card"><p>No inquiries yet.</p></div>
      ) : (
        <div className="admin-list">
          {inquiries.map((i) => (
            <article key={i.id} className="admin-card admin-item">
              <div className="admin-item-top">
                <strong>{i.name}</strong>
                {i.company && <span> · {i.company}</span>}
                <span className="admin-time">{fmt(i.createdAt)}</span>
              </div>
              <p className="admin-meta">
                <a href={`mailto:${i.email}`}>{i.email}</a>
                {i.phone && <> · <a href={`tel:${i.phone.replace(/[^\d+]/g, '')}`}>{i.phone}</a></>}
              </p>
              {i.interest && <p className="admin-meta">Interested in: {i.interest}</p>}
              <p className="admin-message">{i.message}</p>
              <form action={setStatusAction} className="admin-status">
                <input type="hidden" name="id" value={i.id} />
                {STATUSES.map((s) => (
                  <button
                    key={s}
                    type="submit"
                    name="status"
                    value={s}
                    className={`status-btn${i.status === s ? ' active' : ''}`}
                    aria-pressed={i.status === s}
                  >
                    {s}
                  </button>
                ))}
              </form>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
