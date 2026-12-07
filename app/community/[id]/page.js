"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { fetchPublishedApps } from "../../../lib/supabase";
import { AppDetail } from "../../../components/Chrome";

export default function CommunityAppPage({ params }) {
  const { id } = use(params);
  const [app, setApp] = useState(undefined);

  useEffect(() => {
    fetchPublishedApps().then((apps) =>
      setApp(apps.find((a) => a.communityId === id) || null)
    );
  }, [id]);

  if (app === undefined) return <main className="page"><p>Loading app…</p></main>;
  if (!app)
    return (
      <main className="page">
        <h1>App not found</h1>
        <p>This community app listing does not exist or was removed.</p>
        <Link href="/">Back to store</Link>
      </main>
    );
  return <AppDetail app={app} />;
}
