import { promises as fs } from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { Pool } from 'pg';

export type InquiryStatus = 'new' | 'contacted' | 'closed';
export const STATUSES: InquiryStatus[] = ['new', 'contacted', 'closed'];

export type Inquiry = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  status: InquiryStatus;
  ip: string;
  createdAt: string; // ISO string
};

export type NewInquiry = Omit<Inquiry, 'id' | 'status' | 'createdAt'>;

/* ------------------------------------------------------------------ */
/* PostgreSQL (used whenever DATABASE_URL is set)                      */
/* ------------------------------------------------------------------ */
const g = globalThis as unknown as { __aePool?: Pool; __aeSchema?: Promise<void> };

function pool(): Pool {
  if (!g.__aePool) {
    g.__aePool = new Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
  }
  return g.__aePool;
}

function ensureSchema(): Promise<void> {
  if (!g.__aeSchema) {
    g.__aeSchema = pool()
      .query(
        `CREATE TABLE IF NOT EXISTS inquiries (
           id         TEXT PRIMARY KEY,
           name       TEXT NOT NULL,
           company    TEXT NOT NULL DEFAULT '',
           email      TEXT NOT NULL,
           phone      TEXT NOT NULL DEFAULT '',
           interest   TEXT NOT NULL DEFAULT '',
           message    TEXT NOT NULL,
           status     TEXT NOT NULL DEFAULT 'new',
           ip         TEXT NOT NULL DEFAULT '',
           created_at TIMESTAMPTZ NOT NULL DEFAULT now()
         );
         CREATE INDEX IF NOT EXISTS inquiries_created_idx ON inquiries (created_at DESC);`,
      )
      .then(() => undefined)
      .catch((e) => {
        g.__aeSchema = undefined; // retry next time
        throw e;
      });
  }
  return g.__aeSchema;
}

type Row = {
  id: string; name: string; company: string; email: string; phone: string;
  interest: string; message: string; status: string; ip: string; created_at: Date | string;
};

const fromRow = (r: Row): Inquiry => ({
  id: r.id, name: r.name, company: r.company, email: r.email, phone: r.phone,
  interest: r.interest, message: r.message, status: r.status as InquiryStatus, ip: r.ip,
  createdAt: new Date(r.created_at).toISOString(),
});

/* ------------------------------------------------------------------ */
/* JSON file fallback (local development / a VPS with a disk)          */
/* ------------------------------------------------------------------ */
const FILE = path.join(process.cwd(), 'data', 'inquiries.json');
let fileQueue: Promise<unknown> = Promise.resolve();

function useFile() {
  if (process.env.VERCEL) {
    throw new Error('DATABASE_URL is not set. Vercel has no persistent disk, so a Postgres database is required.');
  }
}

async function readFile(): Promise<Inquiry[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, 'utf8')) as Inquiry[];
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw e;
  }
}

// Serialise read-modify-write cycles so concurrent requests can't clobber each other.
function mutateFile<T>(fn: (rows: Inquiry[]) => T | Promise<T>): Promise<T> {
  const run = fileQueue.then(async () => {
    const rows = await readFile();
    const result = await fn(rows);
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(rows, null, 2));
    return result;
  });
  fileQueue = run.catch(() => undefined);
  return run;
}

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */
export const usingPostgres = () => !!process.env.DATABASE_URL;

export async function createInquiry(input: NewInquiry): Promise<Inquiry> {
  const inquiry: Inquiry = {
    ...input,
    id: randomUUID(),
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  if (usingPostgres()) {
    await ensureSchema();
    await pool().query(
      `INSERT INTO inquiries (id, name, company, email, phone, interest, message, status, ip, created_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [inquiry.id, inquiry.name, inquiry.company, inquiry.email, inquiry.phone, inquiry.interest,
       inquiry.message, inquiry.status, inquiry.ip, inquiry.createdAt],
    );
  } else {
    useFile();
    await mutateFile((rows) => { rows.unshift(inquiry); });
  }
  return inquiry;
}

export async function listInquiries(limit = 200): Promise<Inquiry[]> {
  if (usingPostgres()) {
    await ensureSchema();
    const { rows } = await pool().query<Row>(
      'SELECT * FROM inquiries ORDER BY created_at DESC LIMIT $1',
      [limit],
    );
    return rows.map(fromRow);
  }
  useFile();
  return (await readFile()).slice(0, limit);
}

export async function setInquiryStatus(id: string, status: InquiryStatus): Promise<void> {
  if (!STATUSES.includes(status)) throw new Error('Invalid status');
  if (usingPostgres()) {
    await ensureSchema();
    await pool().query('UPDATE inquiries SET status = $1 WHERE id = $2', [status, id]);
    return;
  }
  useFile();
  await mutateFile((rows) => {
    const row = rows.find((r) => r.id === id);
    if (row) row.status = status;
  });
}
