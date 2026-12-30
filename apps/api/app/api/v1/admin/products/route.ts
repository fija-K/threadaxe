import { NextRequest } from "next/server";
import type { ApiSuccess, Paginated, AdminProductListItem, CreateProductInput } from "@threadaxe/shared";
import type { Product, Variant, Category } from "@threadaxe/database/generated/client";
import { db } from "@/lib/db";

type ProductWithCategoryAndVariants = Product & {
  category: Category;
  variants: Variant[];
};

export async function GET() {
  try {
    const items = await db.product.findMany({
      orderBy: { createdAt: "desc" },
      include: { category: true, variants: true },
    }) as ProductWithCategoryAndVariants[];

    const response: ApiSuccess<Paginated<AdminProductListItem>> = {
      data: {
        items: items.map((p) => ({
          id: p.id,
          slug: p.slug,
          sku: p.sku,
          title: p.title,
          status: p.status as AdminProductListItem["status"],
          pricePaise: p.pricePaise,
          stock: p.variants.reduce((sum: number, v: Variant) => sum + v.stock, 0),
          publishedAt: null,
          createdAt: p.createdAt.toISOString(),
        })),
        nextCursor: null,
      },
    };
    return Response.json(response, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("GET /admin/products error:", err);
    return Response.json(
      { error: { code: "INTERNAL_ERROR", message: "Failed to fetch products", requestId: crypto.randomUUID() } },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CreateProductInput;

    const product = await db.product.create({
      data: {
        slug: body.slug,
        title: body.title,
        subtitle: body.subtitle ?? null,
        description: body.description ?? null,
        sku: body.sku,
        categoryId: body.categoryId,
        collectionId: body.collectionId ?? null,
        gsm: body.gsm,
        fabric: body.fabric,
        stickerFinish: body.stickerFinish,
        fitTag: body.fitTag,
        genderTags: body.genderTags,
        garmentTone: body.garmentTone,
        pricePaise: body.pricePaise,
        mrpPaise: body.mrpPaise ?? null,
        status: body.status ?? "DRAFT",
      },
      include: { category: true, collection: true },
    });

    return Response.json(
      { data: product },
      { status: 201, headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("POST /admin/products error:", err);
    return Response.json(
      { error: { code: "INTERNAL_ERROR", message: "Failed to create product", requestId: crypto.randomUUID() } },
      { status: 500 }
    );
  }
}
