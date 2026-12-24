import { notFound } from "next/navigation";
import { db } from "@/db";
import { sites } from "@/db/schema";
import { eq } from "drizzle-orm";
import SiteRenderer from "@/components/SiteRenderer";
import type { SiteData } from "@/lib/templates";

export const instant = false;

export default async function SitePage({
  params,
}: PageProps<"/s/[slug]">) {
  const { slug } = await params;
  const site = await db.query.sites.findFirst({ where: eq(sites.slug, slug) });
  if (!site) notFound();

  let data: SiteData = { sections: [] };
  try {
    data = JSON.parse(site.data);
  } catch {
    // keep default empty data
  }

  return (
    <div className="min-h-screen bg-white">
      <SiteRenderer sections={data.sections} />
    </div>
  );
}
