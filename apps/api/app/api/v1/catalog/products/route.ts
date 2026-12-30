import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import {
  CatalogQuery,
  Measurements,
  Paginated,
  StorefrontProduct,
  ApiSuccess,
  ApiError,
} from "@threadaxe/shared";

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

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

export async function GET(req: NextRequest) {
  try {
    const db = getDb();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category") || undefined;
    const collection = searchParams.get("collection") || undefined;
    const gender = searchParams.get("gender") || undefined;
    const search = searchParams.get("search") || undefined;
    const cursor = searchParams.get("cursor") || undefined;
    const limitRaw = searchParams.get("limit");
    const limit = Math.min(limitRaw ? parseInt(limitRaw, 10) : DEFAULT_LIMIT, MAX_LIMIT);

    const where: Record<string, unknown> = { status: "PUBLISHED" };

    if (category) where.category = category;
    if (collection) where.collectionId = collection;
    if (gender) where.genderTags = { has: gender };
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" as const } },
        { sku: { contains: search, mode: "insensitive" as const } },
        { description: { contains: search, mode: "insensitive" as const } },
      ];
    }

    const products = await db.product.findMany({
      where,
      take: limit + 1,
      cursor: cursor ? { id: cursor } : undefined,
      orderBy: { createdAt: "desc" },
      include: {
        media: { orderBy: { sortOrder: "asc" } },
        measurements: true,
      },
    });

    const hasMore = products.length > limit;
    const items = hasMore ? products.slice(0, limit) : products;
    const nextCursor = hasMore ? items[items.length - 1]!.id : null;

    const body: ApiSuccess<Paginated<StorefrontProduct>> = {
      data: {
        items: items.map(productToStorefront),
        nextCursor,
      },
    };
    return Response.json(body, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    return errorResponse("INTERNAL_ERROR", "Failed to fetch products", 500);
  }
}
