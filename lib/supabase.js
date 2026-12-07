// Public Supabase access for Riyan Apps.
// Only the publishable/anon key is used here. Row Level Security on the
// database allows anonymous users to INSERT a pending submission and to
// SELECT only approved listings from a public view. Contact emails are
// never exposed. No secret/service key exists in this codebase.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function supabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export async function fetchApprovedApps() {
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
    body: JSON.stringify({ ...payload, status: "pending" }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Submission failed (${res.status})`);
  }
}
