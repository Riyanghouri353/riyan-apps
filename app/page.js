"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { SEEDED_APPS, CATEGORIES } from "../lib/apps";
import { fetchPublishedApps } from "../lib/supabase";
import { AppCard } from "../components/Chrome";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [communityApps, setCommunityApps] = useState([]);

  useEffect(() => {
    fetchPublishedApps().then(setCommunityApps);
  }, []);

  const allApps = useMemo(
    () => [...SEEDED_APPS, ...communityApps],
    [communityApps]
  );

  const visible = allApps.filter((app) => {
    const inCategory = category === "All" || app.category === category;
    const q = query.trim().toLowerCase();
    const inSearch =
      !q ||
      [app.name, app.tagline, app.developer, app.category]
        .join(" ")
        .toLowerCase()
        .includes(q);
    return inCategory && inSearch;
  });

  return (
    <>
      <section className="hero">
        <h1>Apps by Riyan Ghouri — and by anyone.</h1>
        <p>
          Riyan Apps is a public, open-source app store built and owned by{" "}
          <strong>Riyan Ghouri</strong>. Browse real apps, read how each app
          works, what it is used for, and its advantages — then download it.
          Anyone can publish their own app here for free.
        </p>
        <div className="hero-actions">
          <Link href="/publish" className="primary-btn">Publish your app</Link>
          <Link href="/about" className="ghost-btn">About this platform</Link>
        </div>
      </section>

      <main className="page">
        <div className="toolbar">
          <input
            className="search"
            type="search"
            placeholder="Search apps, developers, categories…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search apps"
          />
          <div className="chips">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={`chip ${category === c ? "active" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <h2 className="section-title">Apps on Riyan Apps</h2>
        <p className="section-sub">
          Apps built by Riyan Ghouri, plus community apps published by other developers.
        </p>

        {visible.length === 0 ? (
          <p className="empty">No apps match your search yet. Try another word or category.</p>
        ) : (
          <div className="grid">
            {visible.map((app) => (
              <AppCard key={app.slug} app={app} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
