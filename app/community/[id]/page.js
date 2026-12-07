"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { fetchApprovedApps } from "../../../lib/supabase";
import { AppDetail } from "../../../components/Chrome";

export default function CommunityAppPage({ params }) {
  const { id } = use(params);
  const [app, setApp] = useState(undefined);

  useEffect(() => {
    fetchApprovedApps().then((apps) =>
      setApp(apps.find((a) => a.communityId === id) || null)
    );
  }, [id]);

  if (app === undefined) return <main className="page"><p>Loading app…</p></main>;
  if (!app)
    return (
      <main className="page">
        <h1>App not found</h1>
        <p>This community app is not published (yet).</p>
        <Link href="/">Back to store</Link>
      </main>
    );
  return <AppDetail app={app} />;
}
