import { NextRequest } from "next/server";
import { db } from "@/db";
import { sites } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  ctx: RouteContext<"/api/sites/[id]">
) {
  const { id } = await ctx.params;
  const site = await db.query.sites.findFirst({ where: eq(sites.id, id) });
  if (!site) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json(site);
}

export async function PUT(
  request: NextRequest,
  ctx: RouteContext<"/api/sites/[id]">
) {
  const { id } = await ctx.params;
  const body = await request.json();
  const { name, slug, data, theme } = body ?? {};

  try {
    const [site] = await db
      .update(sites)
      .set({
        ...(name !== undefined && { name }),
        ...(slug !== undefined && { slug }),
        ...(data !== undefined && {
          data: typeof data === "string" ? data : JSON.stringify(data),
        }),
        ...(theme !== undefined && { theme }),
        updatedAt: new Date(),
      })
      .where(eq(sites.id, id))
      .returning();
    if (!site) return Response.json({ error: "not found" }, { status: 404 });
    return Response.json(site);
  } catch {
    return Response.json({ error: "slug already taken" }, { status: 409 });
  }
}

export async function DELETE(
  _request: NextRequest,
  ctx: RouteContext<"/api/sites/[id]">
) {
  const { id } = await ctx.params;
  const [site] = await db.delete(sites).where(eq(sites.id, id)).returning();
  if (!site) return Response.json({ error: "not found" }, { status: 404 });
  return Response.json({ ok: true });
}
