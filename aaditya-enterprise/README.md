# AADITYA ENTERPRISE — Website + Backend

Industrial supplier website with a working inquiry backend: form submissions
are validated, saved to a local SQLite database, and emailed to the company.

## What's included

```
public/            → the website itself (index.html, styles.css, script.js)
server.js          → Express server: serves the site + the inquiry API
db.js              → Inquiry storage (dependency-free JSON file at data/inquiries.json)
mailer.js          → Email notifications (nodemailer)
.env.example        → copy to .env and fill in your own values
```

## 1. Install

Requires Node.js 18+.

```bash
npm install
```

## 2. Configure

```bash
cp .env.example .env
```

Then edit `.env`:

- `ADMIN_API_KEY` — any long random string. Lets you view submitted
  inquiries at `GET /api/inquiries` (see below).
- `SMTP_*` — your email provider's SMTP details, used to notify you of new
  inquiries. The example is set up for Gmail with an **App Password**
  (not your normal Gmail password): https://myaccount.google.com/apppasswords
  Any SMTP provider works (Zoho Mail, Outlook, your hosting provider, etc).
- `NOTIFY_EMAIL` — where new-inquiry notifications should be sent
  (defaults to the business email already on the site).

If you skip the SMTP setup, the site still works fully — inquiries are
saved to the database, they just won't trigger an email until SMTP is
configured.

## 3. Run

```bash
npm start        # production
npm run dev       # auto-restarts on file changes (nodemon)
```

Visit **http://localhost:3000**.

## How the inquiry form works

1. Visitor submits the form on the Contact section.
2. `POST /api/inquiry` validates the input server-side (name, valid email,
   message required), rejects spam via a hidden honeypot field, and rate-limits
   to 5 submissions per IP per 10 minutes.
3. The inquiry is saved to `data/inquiries.json`.
4. An email notification is sent to `NOTIFY_EMAIL` (best-effort — a mail
   failure never blocks the form from succeeding, since the data is already
   safely saved).

## Viewing submitted inquiries

```bash
curl -H "x-admin-key: YOUR_ADMIN_API_KEY" http://localhost:3000/api/inquiries
```

Returns the most recent inquiries as JSON. Add `?limit=50&offset=0` to page
through older ones. You can also just open `data/inquiries.json` directly in
any text editor — it's a plain, human-readable JSON file.

**Scaling up:** if this ever needs to handle serious volume or you want a
real relational database, swap the contents of `db.js` for Postgres/MySQL/
SQLite — `server.js` only calls `saveInquiry`, `listInquiries`, and
`countInquiries`, so nothing else needs to change.

## Deploying

This runs anywhere Node.js runs (a VPS, Render, Railway, etc.):

1. Upload the project (excluding `node_modules` and `data/`).
2. Run `npm install` on the server.
3. Set the same environment variables from `.env` in your host's dashboard
   (or upload a `.env` file).
4. Start with `npm start`, ideally behind a process manager like `pm2` so it
   restarts automatically:
   ```bash
   npm install -g pm2
   pm2 start server.js --name aaditya-enterprise
   ```
5. Put a domain + HTTPS in front of it (most hosts, or Nginx + Let's Encrypt
   if self-managing a VPS).

The file at `data/inquiries.json` is your database — back it up
periodically (copying the file is enough).
