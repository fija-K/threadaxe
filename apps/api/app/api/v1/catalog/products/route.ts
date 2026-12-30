import { NextRequest } from "next/server";
import type { ApiSuccess, Paginated, StorefrontProduct, CatalogQuery, GarmentSize, SizeMeasurement } from "@threadaxe/shared";
import type { Product, Media, Variant, Measurement, Category, Collection } from "@threadaxe/database/generated/client";
import { db } from "@/lib/db";

type ProductWithRelations = Product & {
  media: Media[];
  variants: Variant[];
  measurements: Measurement[];
  category: Category;
  collection: Collection | null;
};

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const cursor = searchParams.get("cursor") || undefined;
    const limit = Math.min(
      parseInt(searchParams.get("limit") ?? String(DEFAULT_LIMIT), 10),
      MAX_LIMIT
    );
    const category = searchParams.get("category") || undefined;
    const collection = searchParams.get("collection") || undefined;
    const gender = searchParams.get("gender") || undefined;
    const search = searchParams.get("search") || undefined;

    const where: Record<string, unknown> = { status: "PUBLISHED" };

    if (category) where.category = { slug: category };
    if (collection) where.collection = { slug: collection };
    if (gender) where.genderTags = { has: gender };
    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { slug: { contains: search, mode: "insensitive" } },
        { sku: { contains: search, mode: "insensitive" } },
      ];
    }

    const [items, total] = await Promise.all([
      db.product.findMany({
        where,
        take: limit + 1,
        cursor: cursor ? { id: cursor } : undefined,
        orderBy: { createdAt: "desc" },
        include: {
          media: { orderBy: { sortOrder: "asc" }, take: 1 },
          variants: true,
          measurements: true,
          category: true,
          collection: true,
        },
      }) as Promise<ProductWithRelations[]>,
      db.product.count({ where }),
    ]);

    const hasNextPage = items.length > limit;
    const pageItems = hasNextPage ? items.slice(0, -1) : items;
    const nextCursor = hasNextPage ? pageItems[pageItems.length - 1]?.id || null : null;

    const products: StorefrontProduct[] = pageItems.map((p: ProductWithRelations) => ({
      id: p.id,
      slug: p.slug,
      sku: p.sku,
      title: p.title,
      subtitle: p.subtitle ?? null,
      category: (p.category.name as StorefrontProduct["category"]) || "TEES",
      color: "Black",
      wardrobeCategory: p.wardrobeCategory ?? null,
      fitTag: p.fitTag,
      genderTags: (p.genderTags as StorefrontProduct["genderTags"]) || [],
      gsm: p.gsm,
      fabric: p.fabric,
      stickerFinish: p.stickerFinish as StorefrontProduct["stickerFinish"],
      sigilId: p.sigilId ?? null,
      imageUrl: p.media.find((m: Media) => m.isPrimary)?.url || p.media[0]?.url || "",
      gallery: p.media.map((m: Media) => m.url),
      offerTags: [],
      rating: p.rating ? Number(p.rating) : null,
      reviewCount: p.reviewCount,
      topReview: p.topReview ?? null,
      pricePaise: p.pricePaise,
      mrpPaise: p.mrpPaise ?? null,
      badge: p.badge ?? null,
      garmentTone: p.garmentTone as StorefrontProduct["garmentTone"],
      measurements: Object.fromEntries(
        p.measurements.map((m: Measurement) => [m.size as GarmentSize, { size: m.size as GarmentSize, chestInches: m.chestInches, lengthInches: m.lengthInches, shoulderInches: m.shoulderInches, inStock: m.inStock }])
      ) as Record<GarmentSize, SizeMeasurement>,
      description: p.description ?? null,
      media: p.media.map((m: Media) => ({ id: m.id, type: m.type, url: m.url, alt: m.alt ?? undefined, sortOrder: m.sortOrder, isPrimary: m.isPrimary })),
      variants: p.variants.map((v: Variant) => ({ id: v.id, size: v.size, color: v.color, sku: v.sku, pricePaise: v.pricePaise ?? undefined, stock: v.stock, inStock: v.inStock })),
      categoryDto: { id: p.category.id, name: p.category.name, slug: p.category.slug, description: p.category.description ?? undefined },
      collection: p.collection ? { id: p.collection.id, name: p.collection.name, slug: p.collection.slug, description: p.collection.description ?? undefined } : null,
    }));

    const response: ApiSuccess<Paginated<StorefrontProduct>> = {
      data: { items: products, nextCursor },
    };
    return Response.json(response, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("GET /catalog/products error:", err);
    return Response.json(
      { error: { code: "INTERNAL_ERROR", message: "Failed to fetch products", requestId: crypto.randomUUID() } },
      { status: 500 }
    );
  }
}
