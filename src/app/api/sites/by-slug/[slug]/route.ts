import { NextRequest } from "next/server";
import { db } from "@/db";
import { sites } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  ctx: RouteContext<"/api/sites/by-slug/[slug]">
) {
  const { slug } = await ctx.params;
  const site = await db.query.sites.findFirst({ where: eq(sites.slug, slug) });
  if (!site) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json(site);
}
