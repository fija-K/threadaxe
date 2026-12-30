import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { CategoryDto, ApiSuccess, ApiError } from "@threadaxe/shared";

function requestId() {
  return crypto.randomUUID();
}

function errorResponse(
  code: string,
  message: string,
  status: number,
  details?: Record<string, unknown>
): Response {
  const rid = requestId();
  const body: ApiError = { error: { code, message, requestId: rid, ...(details ? { details } : {}) } };
  return Response.json(body, { status });
}

export async function GET(_req: NextRequest) {
  try {
    const db = getDb();
    const categories = await db.category.findMany({
      orderBy: { name: "asc" },
    });

    const body: ApiSuccess<CategoryDto[]> = {
      data: categories.map((c: { id: string; name: string; slug: string; description: string | null }) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        description: c.description ?? null,
      })),
    };
    return Response.json(body, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    return errorResponse("INTERNAL_ERROR", "Failed to fetch categories", 500);
  }
}
