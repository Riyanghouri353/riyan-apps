// Public Publish API for Riyan Apps.
// Anyone can publish an app with one POST — no API key, no approval step,
// no manual upload. Inserts go through the Supabase publishable/anon key
// only; Row Level Security forces status='published' and blocks anonymous
// update/delete. Contact emails are never returned. No secret key here.
import { NextResponse } from "next/server";
import { CATEGORIES } from "../../../lib/apps";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const PLATFORMS = ["Android", "Web", "Android + Web", "Windows", "Other"];
const CATEGORY_LIST = CATEGORIES.filter((c) => c !== "All");

// field -> [min, max] character limits, mirroring the database checks
const TEXT_FIELDS = {
  name: [2, 60],
  tagline: [5, 120],
  description: [20, 2000],
  how_it_works: [10, 1000],
  use_case: [10, 1000],
  advantages: [10, 1000],
  developer_name: [2, 60],
  contact_email: [5, 120],
};
const ALIASES = {
  developer: "developer_name",
  use_cases: "use_case",
  what_used_for: "use_case",
};

function headers() {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
  };
}

function validate(input) {
  const fields = {};
  const data = {};
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { fields: { body: "Send a JSON object." }, data };
  }
  const body = { ...input };
  for (const [alias, canonical] of Object.entries(ALIASES)) {
    if (body[canonical] === undefined && body[alias] !== undefined) {
      body[canonical] = body[alias];
    }
  }
  for (const [field, [min, max]] of Object.entries(TEXT_FIELDS)) {
    const value = typeof body[field] === "string" ? body[field].trim() : "";
    if (!value) fields[field] = `${field} is required.`;
    else if (value.length < min || value.length > max)
      fields[field] = `${field} must be ${min}-${max} characters.`;
    else data[field] = value;
  }
  if (data.contact_email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.contact_email)) {
    fields.contact_email = "contact_email must be a valid email address.";
    delete data.contact_email;
  }
  if (!CATEGORY_LIST.includes(body.category)) {
    fields.category = `category must be one of: ${CATEGORY_LIST.join(", ")}.`;
  } else data.category = body.category;
  if (!PLATFORMS.includes(body.platform)) {
    fields.platform = `platform must be one of: ${PLATFORMS.join(", ")}.`;
  } else data.platform = body.platform;

  const download = typeof body.download_url === "string" ? body.download_url.trim() : "";
  if (!download) fields.download_url = "download_url is required.";
  else if (download.length > 500 || !download.startsWith("https://"))
    fields.download_url = "download_url must be an https:// link, max 500 characters.";
  else data.download_url = download;

  if (body.icon_url !== undefined && body.icon_url !== null && body.icon_url !== "") {
    const icon = typeof body.icon_url === "string" ? body.icon_url.trim() : "";
    if (!icon || icon.length > 500 || !icon.startsWith("https://"))
      fields.icon_url = "icon_url must be an https:// link, max 500 characters.";
    else data.icon_url = icon;
  } else data.icon_url = null;

  if (body.version !== undefined && body.version !== null && body.version !== "") {
    const version = typeof body.version === "string" ? body.version.trim() : "";
    if (!version || version.length > 30)
      fields.version = "version must be max 30 characters.";
    else data.version = version;
  } else data.version = null;

  return { fields, data };
}

export async function GET() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return NextResponse.json({ error: "API is not configured." }, { status: 503 });
  }
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/riyan_apps_public?select=id,created_at,name,tagline,description,how_it_works,use_case,advantages,developer_name,category,platform,version,download_url,icon_url,status&order=created_at.desc`,
    { headers: headers(), cache: "no-store" }
  );
  if (!res.ok) {
    return NextResponse.json({ error: "Could not load apps." }, { status: 502 });
  }
  const apps = await res.json();
  return NextResponse.json({ apps });
}

export async function POST(request) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return NextResponse.json({ error: "API is not configured." }, { status: 503 });
  }
  let input;
  try {
    input = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Validation failed", fields: { body: "Send valid JSON." } },
      { status: 400 }
    );
  }
  const { fields, data } = validate(input);
  if (Object.keys(fields).length) {
    return NextResponse.json({ error: "Validation failed", fields }, { status: 400 });
  }
  const res = await fetch(`${SUPABASE_URL}/rest/v1/riyan_apps_submissions`, {
    method: "POST",
    headers: { ...headers(), Prefer: "return=minimal" },
    body: JSON.stringify({ ...data, status: "published" }),
  });
  if (!res.ok) {
    return NextResponse.json(
      { error: "Publishing failed. Check every field and try again." },
      { status: 502 }
    );
  }
  // Best effort: find the new listing id in the public view.
  let id = null;
  try {
    const q = new URLSearchParams({
      select: "id",
      name: `eq.${data.name}`,
      developer_name: `eq.${data.developer_name}`,
      order: "created_at.desc",
      limit: "1",
    });
    const view = await fetch(`${SUPABASE_URL}/rest/v1/riyan_apps_public?${q}`, {
      headers: headers(),
      cache: "no-store",
    });
    if (view.ok) {
      const rows = await view.json();
      if (rows.length) id = rows[0].id;
    }
  } catch {}
  const origin = new URL(request.url).origin;
  return NextResponse.json(
    {
      id,
      status: "published",
      live: true,
      listing_url: id ? `${origin}/community/${id}` : `${origin}/`,
      storefront_url: `${origin}/`,
    },
    { status: 201 }
  );
}
