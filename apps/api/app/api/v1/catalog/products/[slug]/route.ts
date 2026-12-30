import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { StorefrontProduct, Measurements, ApiSuccess, ApiError } from "@threadaxe/shared";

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

function productToStorefront(p: any): StorefrontProduct {
  return {
    id: p.id,
    slug: p.slug,
    sku: p.sku,
    title: p.title,
    subtitle: p.subtitle ?? null,
    category: p.category,
    color: p.color,
    wardrobeCategory: p.wardrobeCategory ?? null,
    fitTag: p.fitTag ?? null,
    genderTags: p.genderTags,
    gsm: p.gsm ?? null,
    fabric: p.fabric ?? null,
    stickerFinish: p.stickerFinish,
    sigilId: p.sigilId ?? null,
    imageUrl: p.imageUrl,
    gallery: p.media
      .filter((m: any) => m.type === "IMAGE")
      .map((m: any) => m.url),
    offerTags: p.offerTags,
    rating: p.rating ?? null,
    reviewCount: p.reviewCount,
    topReview: p.topReview ?? null,
    pricePaise: p.pricePaise,
    mrpPaise: p.mrpPaise ?? null,
    badge: p.badge ?? null,
    garmentTone: p.garmentTone,
    measurements: Object.fromEntries(
      p.measurements.map((m: any) => [m.size, { chestInches: m.chestInches, lengthInches: m.lengthInches, shoulderInches: m.shoulderInches }])
    ) as Measurements,
    description: p.description ?? null,
  };
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const db = getDb();
    const { slug } = await params;

    const product = await db.product.findUnique({
      where: { slug },
      include: {
        media: { orderBy: { sortOrder: "asc" } },
        measurements: true,
      },
    });

    if (!product || product.status !== "PUBLISHED") {
      return errorResponse("NOT_FOUND", "Product not found", 404);
    }

    const body: ApiSuccess<StorefrontProduct> = { data: productToStorefront(product) };
    return Response.json(body, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    return errorResponse("INTERNAL_ERROR", "Failed to fetch product", 500);
  }
}
