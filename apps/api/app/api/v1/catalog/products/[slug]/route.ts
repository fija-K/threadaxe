import type { ApiSuccess, StorefrontProduct, GarmentSize, SizeMeasurement } from "@threadaxe/shared";
import type { Product, Media, Variant, Measurement, Category, Collection } from "@threadaxe/database/generated/client";
import { db } from "@/lib/db";

type ProductWithRelations = Product & {
  media: Media[];
  variants: Variant[];
  measurements: Measurement[];
  category: Category;
  collection: Collection | null;
};

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const product = await db.product.findUnique({
      where: { slug, status: "PUBLISHED" },
      include: {
        media: { orderBy: { sortOrder: "asc" } },
        variants: true,
        measurements: true,
        category: true,
        collection: true,
      },
    }) as ProductWithRelations | null;

    if (!product) {
      return Response.json(
        { error: { code: "NOT_FOUND", message: "Product not found", requestId: crypto.randomUUID() } },
        { status: 404 }
      );
    }

    const response: ApiSuccess<StorefrontProduct> = {
      data: {
        id: product.id,
        slug: product.slug,
        sku: product.sku,
        title: product.title,
        subtitle: product.subtitle ?? null,
        category: (product.category.name as StorefrontProduct["category"]) || "TEES",
        color: "Black",
        wardrobeCategory: product.wardrobeCategory ?? null,
        fitTag: product.fitTag,
        genderTags: (product.genderTags as StorefrontProduct["genderTags"]) || [],
        gsm: product.gsm,
        fabric: product.fabric,
        stickerFinish: product.stickerFinish as StorefrontProduct["stickerFinish"],
        sigilId: product.sigilId ?? null,
        imageUrl: product.media.find((m: Media) => m.isPrimary)?.url || product.media[0]?.url || "",
        gallery: product.media.map((m: Media) => m.url),
        offerTags: [],
        rating: product.rating ? Number(product.rating) : null,
        reviewCount: product.reviewCount,
        topReview: product.topReview ?? null,
        pricePaise: product.pricePaise,
        mrpPaise: product.mrpPaise ?? null,
        badge: product.badge ?? null,
        garmentTone: product.garmentTone as StorefrontProduct["garmentTone"],
        measurements: Object.fromEntries(
          product.measurements.map((m: Measurement) => [m.size as GarmentSize, { size: m.size as GarmentSize, chestInches: m.chestInches, lengthInches: m.lengthInches, shoulderInches: m.shoulderInches, inStock: m.inStock }])
        ) as Record<GarmentSize, SizeMeasurement>,
        description: product.description ?? null,
        media: product.media.map((m: Media) => ({ id: m.id, type: m.type, url: m.url, alt: m.alt ?? undefined, sortOrder: m.sortOrder, isPrimary: m.isPrimary })),
        variants: product.variants.map((v: Variant) => ({ id: v.id, size: v.size, color: v.color, sku: v.sku, pricePaise: v.pricePaise ?? undefined, stock: v.stock, inStock: v.inStock })),
        categoryDto: { id: product.category.id, name: product.category.name, slug: product.category.slug, description: product.category.description ?? undefined },
        collection: product.collection ? { id: product.collection.id, name: product.collection.name, slug: product.collection.slug, description: product.collection.description ?? undefined } : null,
      },
    };
    return Response.json(response, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("GET /catalog/products/:slug error:", err);
    return Response.json(
      { error: { code: "INTERNAL_ERROR", message: "Failed to fetch product", requestId: crypto.randomUUID() } },
      { status: 500 }
    );
  }
}
