# Riyan Apps

**Riyan Apps** is a public, open-source app store platform **built and owned by Riyan Ghouri**.

Live site: https://riyan-apps.vercel.app

Anyone can browse apps, read how each app works, what it is used for, and its
advantages — and anyone can publish their own app for free. Submissions are
reviewed before they appear publicly.

## Ownership and license

- Platform owner and builder: **Riyan Ghouri**
- Platform code: MIT License, copyright Riyan Ghouri (see `LICENSE`)
- Listed apps, names, icons, and trademarks remain the property of their own
  developers. Riyan Apps links to each developer's own download page; it does
  not host or repackage other people's apps.

## Publish your app

1. Open https://riyan-apps.vercel.app/publish
2. Fill in your app name, tagline, description, how it works, what it is used
   for, advantages, developer name, contact email, category, platform, and an
   https download/open link (no direct APK hosting).
3. Submit. Your app starts as **pending** and appears publicly only after
   approval by Riyan Ghouri. See the publishing guidelines on the site.

Developers can also propose changes to this repository with a pull request.

## How publishing works (technical)

- Submissions are stored in Supabase table `riyan_apps_submissions`
  (see `supabase/schema.sql`).
- Row Level Security: anonymous users can only INSERT rows forced to
  `status = 'pending'`, and can only SELECT approved rows through the
  `riyan_apps_public` view (which never exposes contact emails).
  No anonymous update/delete.
- Database checks enforce https URLs, length limits, and category/platform
  allowlists.
- Only the Supabase publishable/anon key is used in the client, via
  `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
  No secret/service key exists in this codebase.

### Approving submissions (owner)

In the Supabase dashboard SQL editor:

```sql
select id, name, developer_name, contact_email, download_url, created_at
from public.riyan_apps_submissions where status = 'pending';

update public.riyan_apps_submissions set status = 'approved' where id = '<id>';
-- or
update public.riyan_apps_submissions set status = 'rejected' where id = '<id>';
```

## Local development

```bash
npm install
cp .env.example .env.local   # fill in your Supabase URL + publishable key
npm run dev
```

Production build:

```bash
npm run build
npm start
```

## Tech

Next.js (App Router), JavaScript/JSX, Supabase (Postgres + RLS), deployed on Vercel.
