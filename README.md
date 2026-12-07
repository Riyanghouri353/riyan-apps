# Riyan Apps

**Riyan Apps** is a public, open-source app store platform **built and owned by Riyan Ghouri**.

Live site: https://riyan-apps.vercel.app

Anyone can browse apps, read how each app works, what it is used for, and its
advantages — and anyone can publish their own app for free. There is no
approval step: a valid submission appears publicly immediately.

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
3. Submit. Your app is **published immediately** — no approval step. You are
   responsible for your app and its download link; Riyan Apps does not scan
   or endorse community apps. See the publishing guidelines on the site.

Developers can also propose changes to this repository with a pull request.

## Publish API

Publish directly from code — no API key, no manual upload, live immediately:

```bash
curl -X POST https://riyan-apps.vercel.app/api/apps \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My App",
    "tagline": "One clear line about my app",
    "description": "What my app is, in plain words, at least twenty characters.",
    "how_it_works": "Open the app, tap start, and it does the job step by step.",
    "use_case": "For people who need this job done quickly every day.",
    "advantages": "Free, fast, works offline, and no account needed.",
    "developer_name": "Your Name",
    "contact_email": "you@example.com",
    "category": "Tools",
    "platform": "Android",
    "version": "1.0.0",
    "download_url": "https://your-site.example/download"
  }'
```

Success returns HTTP 201 with `id`, `status: "published"`, and
`listing_url`. Invalid fields return HTTP 400 with per-field messages.
`GET /api/apps` returns public listings (never contact emails).
Full docs with JavaScript and Python examples:
https://riyan-apps.vercel.app/docs/api

## How publishing works (technical)

- Submissions are stored in Supabase table `riyan_apps_submissions`
  (see `supabase/schema.sql`).
- Row Level Security: anonymous users can only INSERT rows forced to
  `status = 'published'` (live immediately), and can only SELECT published
  rows through the `riyan_apps_public` view (which never exposes contact
  emails). No anonymous update/delete, so nobody can edit or remove
  someone else's app.
- Database checks enforce https URLs, length limits, and category/platform
  allowlists.
- Only the Supabase publishable/anon key is used in the client, via
  `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
  No secret/service key exists in this codebase.

### Removing a listing (owner takedown only)

There is no pre-approval. If a listing is abusive or illegal, the owner can
take it down afterwards in the Supabase dashboard SQL editor:

```sql
update public.riyan_apps_submissions set status = 'removed' where id = '<id>';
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
