// Public Supabase access for Riyan Apps.
// Only the publishable/anon key is used here. Row Level Security on the
// database allows anonymous users to INSERT a listing that is published
// immediately (no approval step) and to SELECT published listings from a
// public view. Anonymous users cannot update or delete anything, and
// contact emails are never exposed. No secret/service key exists here.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function supabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export async function fetchPublishedApps() {
  if (!supabaseConfigured()) return [];
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/riyan_apps_public?select=*&order=created_at.desc`,
      {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
      }
    );
    if (!res.ok) return [];
    const rows = await res.json();
    return rows.map((r) => ({
      slug: `community-${r.id}`,
      communityId: r.id,
      name: r.name,
      tagline: r.tagline,
      description: r.description,
      howItWorks: r.how_it_works,
      useCase: r.use_case,
      advantages: r.advantages,
      developer: r.developer_name,
      category: r.category,
      platform: r.platform,
      version: r.version || "—",
      status: "Community",
      downloadUrl: r.download_url,
      downloadLabel: "Download / Open",
      iconUrl: r.icon_url || null,
      accent: "#c9a7ff",
      initials: r.name.slice(0, 2).toUpperCase(),
    }));
  } catch {
    return [];
  }
}

export async function submitApp(payload) {
  if (!supabaseConfigured()) {
    throw new Error("Publishing is not configured yet.");
  }
  const res = await fetch(`${SUPABASE_URL}/rest/v1/riyan_apps_submissions`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ ...payload, status: "published" }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Submission failed (${res.status})`);
  }
  // Best effort: find the just-published listing in the public view so the
  // success screen can link straight to it.
  try {
    const q = new URLSearchParams({
      select: "id",
      name: `eq.${payload.name}`,
      developer_name: `eq.${payload.developer_name}`,
      order: "created_at.desc",
      limit: "1",
    });
    const view = await fetch(`${SUPABASE_URL}/rest/v1/riyan_apps_public?${q}`, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
    });
    if (view.ok) {
      const rows = await view.json();
      if (rows.length) return rows[0].id;
    }
  } catch {}
  return null;
}
