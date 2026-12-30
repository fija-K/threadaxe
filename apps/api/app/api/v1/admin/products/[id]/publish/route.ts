import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { ApiSuccess, ApiError } from "@threadaxe/shared";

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

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const db = getDb();
    const { id } = await params;

    const product = await db.product.update({
      where: { id },
      data: { status: "PUBLISHED" },
      select: { id: true, slug: true, status: true },
    });

    const body: ApiSuccess<{ id: string; slug: string; status: string }> = {
      data: product,
    };
    return Response.json(body, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    return errorResponse("INTERNAL_ERROR", "Failed to publish product", 500);
  }
}
