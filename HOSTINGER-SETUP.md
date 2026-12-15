# Dresberg website — Hostinger setup (forms + admin dashboard)

The site is a static React app. Forms, Dresbot chats and the admin dashboard
run on a small PHP/MySQL backend in `public/api/` — built into `dist/api/`
on every build. Everything below is one-time.

## 1. Create the database (hPanel)

1. **Websites → Dashboard → Databases → MySQL Databases → Create new**
   - Database name: `dresberg`
   - Username: `dresberg`
   - Password: save it somewhere safe.
2. Note the host (usually `localhost` on shared hosting) and the full names
   hPanel gives you (often prefixed, e.g. `u123456789_dresberg`).

## 2. Publish the site files

Upload the contents of the built `dist/` folder to the domain's
`public_html` (File Manager or FTP). The important parts:

- `index.html` and `assets/` — the website
- `.htaccess` (in the root) — lets page URLs like `/contact` refresh correctly
- `admin/index.html` — your dashboard
- `api/*.php` — the backend (includes `.htaccess` protecting `config.php`)

> ⚠️ Netlify does **not** run PHP. On Netlify the forms quietly fall back to
> WhatsApp/email. The dashboard and database only work on Hostinger (or any
> PHP host). If you move the domain to Hostinger, upload a fresh `dist/`.

## 3. Run the setup wizard

1. Open `https://YOUR-DOMAIN/admin/`
2. Step 1: choose **MySQL**, enter host / database / username / password
   from step 1 above.
3. Step 2: **From email** (an address on your domain, e.g.
   `website@yourdomain.com` — create it under **Emails**; Hostinger needs
   this to exist or mail may not send) and **Notify emails** — your up-to-5
   addresses, comma-separated. These get every new submission.
4. Step 3: set your **admin password** (min 8 characters). This is your
   dashboard login — keep it safe.
5. Finish. The wizard writes `api/config.php` (locked down by `.htaccess`)
   and creates the tables automatically.

## 4. Protect the admin (recommended)

- Use a long password and never share it via chat/email.
- Optional: hPanel → **Security → Password Protect Directories** on the
  `admin` folder for a second layer.
- The dashboard sets an HttpOnly session cookie; sign out when done.

## Forgotten admin password

Don't panic — you can reset it yourself any time without touching the
database:

1. In hPanel → **File Manager**, open the `api` folder (the one with
   `admin.php` in it) and create a new file named exactly `reset.key`.
2. Edit it and put a secret phrase inside — anything only you know, e.g.
   `my mums maiden name and the year...`. Save.
3. Open `yourdomain.com/admin/`, click **Forgot your password?**, type
   that exact phrase plus your new admin password (twice), and submit.
4. The reset works **once only**: the `reset.key` file deletes itself from
   the server immediately after a successful reset, so nobody can reuse
   it. Sign in with your new password.

Notes: the phrase is compared exactly (capital letters matter, spaces at
the ends are ignored). The `api/.htaccess` already blocks anyone from
downloading `reset.key` from the web. Only someone signed in to your
Hostinger account can create the file — keep your hPanel login safe.
Tip: save the real admin password in a password manager (browser built-in
is fine) so you'll rarely need this.


## How it works day to day

| What | Where it lands |
|---|---|
| Contact / Careers / Tourism / Newsletter forms | MySQL + email to your notify addresses + auto-reply to the visitor |
| Dresbot chats | Saved to **Dresbot Chats** in the dashboard (leads with ★) |
| Spam attempts | Honeypot + time-trap → **Spam** filter, never emailed |

In the dashboard you can change status (**New → Contacted → Completed**,
plus **Archive**, **Spam**, **Trash/Restore**), add notes, reply by
**Email** or **WhatsApp** in one click, search/filter, and **Export CSV**.

## If something's wrong

- **Dashboard says "Backend not installed yet"** → step 3 not finished, or
  `api/config.php` missing/not uploaded.
- **"Database connection failed"** → re-check the MySQL details in hPanel.
- **No notification emails** → confirm the From address exists as a mailbox
  on the domain, and check spam folders once.
- **Forms work but nothing arrives on Netlify** → expected: PHP doesn't run
  there. Move hosting to Hostinger for the full system.
