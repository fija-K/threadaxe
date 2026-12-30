import type { ApiSuccess, Paginated, CollectionDto } from "@threadaxe/shared";
import type { Collection } from "@threadaxe/database/generated/client";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const items = await db.collection.findMany({
      orderBy: { name: "asc" },
    }) as Collection[];

    const response: ApiSuccess<Paginated<CollectionDto>> = {
      data: {
        items: items.map((c) => ({ id: c.id, name: c.name, slug: c.slug, description: c.description ?? undefined })),
        nextCursor: null,
      },
    };
    return Response.json(response, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("GET /catalog/collections error:", err);
    return Response.json(
      { error: { code: "INTERNAL_ERROR", message: "Failed to fetch collections", requestId: crypto.randomUUID() } },
      { status: 500 }
    );
  }
}
