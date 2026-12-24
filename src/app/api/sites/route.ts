import { NextRequest } from "next/server";
import { db } from "@/db";
import { sites } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  const all = await db.select().from(sites).orderBy(desc(sites.updatedAt));
  return Response.json(all);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, slug, data, theme } = body ?? {};

  if (!name || !slug) {
    return Response.json({ error: "name and slug are required" }, { status: 400 });
  }

  try {
    const [site] = await db
      .insert(sites)
      .values({
        name,
        slug,
        data: typeof data === "string" ? data : JSON.stringify(data ?? {}),
        theme: theme ?? "light",
      })
      .returning();
    return Response.json(site, { status: 201 });
  } catch {
    return Response.json({ error: "slug already taken" }, { status: 409 });
  }
}
