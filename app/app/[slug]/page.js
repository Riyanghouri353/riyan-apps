import { notFound } from "next/navigation";
import { SEEDED_APPS, getSeededApp } from "../../../lib/apps";
import { AppDetail } from "../../../components/Chrome";

export function generateStaticParams() {
  return SEEDED_APPS.map((a) => ({ slug: a.slug }));
}

export default async function AppPage({ params }) {
  const { slug } = await params;
  const app = getSeededApp(slug);
  if (!app) notFound();
  return <AppDetail app={app} />;
}
