import type { ApiSuccess } from "@threadaxe/shared";
import { db } from "@/lib/db";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await db.product.update({
      where: { id },
      data: { status: "ARCHIVED" },
    });

    return Response.json({ data: product }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("POST /admin/products/:id/archive error:", err);
    return Response.json(
      { error: { code: "INTERNAL_ERROR", message: "Failed to archive product", requestId: crypto.randomUUID() } },
      { status: 500 }
    );
  }
}
