import type { ApiSuccess } from "@threadaxe/shared";
import { db } from "@/lib/db";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await db.product.findUnique({
      where: { id },
      include: { category: true, collection: true, variants: true, media: true, measurements: true },
    });

    if (!product) {
      return Response.json(
        { error: { code: "NOT_FOUND", message: "Product not found", requestId: crypto.randomUUID() } },
        { status: 404 }
      );
    }

    return Response.json({ data: product }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("GET /admin/products/:id error:", err);
    return Response.json(
      { error: { code: "INTERNAL_ERROR", message: "Failed to fetch product", requestId: crypto.randomUUID() } },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const product = await db.product.update({
      where: { id },
      data: {
        ...(body.title !== undefined && { title: body.title }),
        ...(body.subtitle !== undefined && { subtitle: body.subtitle }),
        ...(body.description !== undefined && { description: body.description }),
        ...(body.gsm !== undefined && { gsm: body.gsm }),
        ...(body.fabric !== undefined && { fabric: body.fabric }),
        ...(body.stickerFinish !== undefined && { stickerFinish: body.stickerFinish }),
        ...(body.fitTag !== undefined && { fitTag: body.fitTag }),
        ...(body.genderTags !== undefined && { genderTags: body.genderTags }),
        ...(body.garmentTone !== undefined && { garmentTone: body.garmentTone }),
        ...(body.pricePaise !== undefined && { pricePaise: body.pricePaise }),
        ...(body.mrpPaise !== undefined && { mrpPaise: body.mrpPaise }),
        ...(body.badge !== undefined && { badge: body.badge }),
        ...(body.rating !== undefined && { rating: body.rating }),
        ...(body.status !== undefined && { status: body.status }),
        ...(body.categoryId !== undefined && { categoryId: body.categoryId }),
        ...(body.collectionId !== undefined && { collectionId: body.collectionId }),
      },
    });

    return Response.json({ data: product }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("PATCH /admin/products/:id error:", err);
    return Response.json(
      { error: { code: "INTERNAL_ERROR", message: "Failed to update product", requestId: crypto.randomUUID() } },
      { status: 500 }
    );
  }
}
