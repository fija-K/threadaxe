import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { auth, requireRole, AUTH_ROLES } from "@/lib/auth";
import {
  AdminProductListItem,
  AdminProductDto,
  CreateProductInput,
  ApiSuccess,
  ApiError,
} from "@threadaxe/shared";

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

async function getSession(req: NextRequest) {
  return await auth.api.getSession({ headers: req.headers });
}

function productToAdminListItem(p: any): AdminProductListItem {
  return {
    id: p.id,
    slug: p.slug,
    sku: p.sku,
    title: p.title,
    status: p.status,
    pricePaise: p.pricePaise,
    createdAt: p.createdAt.toISOString(),
  };
}

function productToAdminDto(p: any): AdminProductDto {
  return {
    id: p.id,
    slug: p.slug,
    sku: p.sku,
    title: p.title,
    subtitle: p.subtitle ?? null,
    description: p.description ?? null,
    category: p.category,
    color: p.color,
    status: p.status,
    pricePaise: p.pricePaise,
    mrpPaise: p.mrpPaise ?? null,
    variants: p.variants.map((v: any) => ({
      id: v.id,
      productId: v.productId,
      size: v.size,
      color: v.color,
      sku: v.sku,
      pricePaise: v.pricePaise ?? null,
      stock: v.stock,
      inStock: v.inStock,
    })),
    media: p.media.map((m: any) => ({
      id: m.id,
      productId: m.productId,
      type: m.type,
      url: m.url,
      alt: m.alt ?? null,
      sortOrder: m.sortOrder,
      isPrimary: m.isPrimary,
    })),
    measurements: p.measurements.map((m: any) => ({
      id: m.id,
      productId: m.productId,
      size: m.size,
      chestInches: m.chestInches,
      lengthInches: m.lengthInches,
      shoulderInches: m.shoulderInches,
      inStock: m.inStock,
    })),
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

export async function GET(_req: NextRequest) {
  const session = await getSession(_req);
  const roleCheck = requireRole(session, [AUTH_ROLES.OWNER, AUTH_ROLES.STAFF]);
  if (!roleCheck.allowed) {
    return errorResponse(roleCheck.code!, "Unauthorized", roleCheck.status);
  }

  try {
    const products = await db.product.findMany({
      orderBy: { createdAt: "desc" },
      include: { variants: true, media: true, measurements: true },
    });

    const body: ApiSuccess<AdminProductListItem[]> = {
      data: products.map(productToAdminListItem),
    };
    return Response.json(body, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    return errorResponse("INTERNAL_ERROR", "Failed to fetch products", 500);
  }
}

export async function POST(req: NextRequest) {
  const session = await getSession(req);
  const roleCheck = requireRole(session, [AUTH_ROLES.OWNER, AUTH_ROLES.STAFF]);
  if (!roleCheck.allowed) {
    return errorResponse(roleCheck.code!, "Unauthorized", roleCheck.status);
  }

  try {
    const body = (await req.json()) as CreateProductInput;

    const product = await db.product.create({
      data: {
        slug: body.slug,
        sku: body.sku,
        title: body.title,
        subtitle: body.subtitle ?? null,
        description: body.description ?? null,
        category: body.category,
        color: body.color,
        wardrobeCategory: body.wardrobeCategory ?? null,
        fitTag: body.fitTag ?? null,
        genderTags: body.genderTags,
        gsm: body.gsm ?? null,
        fabric: body.fabric ?? null,
        stickerFinish: body.stickerFinish,
        sigilId: body.sigilId ?? null,
        imageUrl: body.imageUrl,
        offerTags: body.offerTags ?? [],
        rating: body.rating ?? null,
        pricePaise: body.pricePaise,
        mrpPaise: body.mrpPaise ?? null,
        badge: body.badge ?? null,
        garmentTone: body.garmentTone,
        status: body.status ?? "DRAFT",
      },
      include: { variants: true, media: true, measurements: true },
    });

    const res: ApiSuccess<AdminProductDto> = { data: productToAdminDto(product) };
    return Response.json(res, { status: 201, headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    return errorResponse("INTERNAL_ERROR", "Failed to create product", 500);
  }
}
