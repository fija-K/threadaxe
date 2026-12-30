import type { ApiSuccess, Paginated, CategoryDto } from "@threadaxe/shared";
import type { Category } from "@threadaxe/database/generated/client";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const items = await db.category.findMany({
      orderBy: { name: "asc" },
    }) as Category[];

    const response: ApiSuccess<Paginated<CategoryDto>> = {
      data: {
        items: items.map((c) => ({ id: c.id, name: c.name, slug: c.slug, description: c.description ?? undefined })),
        nextCursor: null,
      },
    };
    return Response.json(response, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("GET /catalog/categories error:", err);
    return Response.json(
      { error: { code: "INTERNAL_ERROR", message: "Failed to fetch categories", requestId: crypto.randomUUID() } },
      { status: 500 }
    );
  }
}
