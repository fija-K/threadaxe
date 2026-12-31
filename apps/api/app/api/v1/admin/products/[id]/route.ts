import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { auth, requireRole, AUTH_ROLES } from "@/lib/auth";
import {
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

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession(_req);
  const roleCheck = requireRole(session, [AUTH_ROLES.OWNER, AUTH_ROLES.STAFF]);
  if (!roleCheck.allowed) {
    return errorResponse(roleCheck.code!, "Unauthorized", roleCheck.status);
  }

  try {
    const { id } = await params;

    const product = await db.product.findUnique({
      where: { id },
      include: { variants: true, media: true, measurements: true },
    });

    if (!product) {
      return errorResponse("NOT_FOUND", "Product not found", 404);
    }

    const body: ApiSuccess<AdminProductDto> = { data: productToAdminDto(product) };
    return Response.json(body, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    return errorResponse("INTERNAL_ERROR", "Failed to fetch product", 500);
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession(req);
  const roleCheck = requireRole(session, [AUTH_ROLES.OWNER, AUTH_ROLES.STAFF]);
  if (!roleCheck.allowed) {
    return errorResponse(roleCheck.code!, "Unauthorized", roleCheck.status);
  }

  try {
    const { id } = await params;
    const body = (await req.json()) as Partial<CreateProductInput>;

    const product = await db.product.update({
      where: { id },
      data: {
        ...(body.slug !== undefined && { slug: body.slug }),
        ...(body.title !== undefined && { title: body.title }),
        ...(body.subtitle !== undefined && { subtitle: body.subtitle ?? null }),
        ...(body.description !== undefined && { description: body.description ?? null }),
        ...(body.category !== undefined && { category: body.category }),
        ...(body.color !== undefined && { color: body.color }),
        ...(body.wardrobeCategory !== undefined && { wardrobeCategory: body.wardrobeCategory ?? null }),
        ...(body.fitTag !== undefined && { fitTag: body.fitTag ?? null }),
        ...(body.genderTags !== undefined && { genderTags: body.genderTags }),
        ...(body.gsm !== undefined && { gsm: body.gsm ?? null }),
        ...(body.fabric !== undefined && { fabric: body.fabric ?? null }),
        ...(body.stickerFinish !== undefined && { stickerFinish: body.stickerFinish }),
        ...(body.sigilId !== undefined && { sigilId: body.sigilId ?? null }),
        ...(body.imageUrl !== undefined && { imageUrl: body.imageUrl }),
        ...(body.offerTags !== undefined && { offerTags: body.offerTags }),
        ...(body.rating !== undefined && { rating: body.rating ?? null }),
        ...(body.pricePaise !== undefined && { pricePaise: body.pricePaise }),
        ...(body.mrpPaise !== undefined && { mrpPaise: body.mrpPaise ?? null }),
        ...(body.badge !== undefined && { badge: body.badge ?? null }),
        ...(body.garmentTone !== undefined && { garmentTone: body.garmentTone }),
        ...(body.status !== undefined && { status: body.status }),
      },
      include: { variants: true, media: true, measurements: true },
    });

    const res: ApiSuccess<AdminProductDto> = { data: productToAdminDto(product) };
    return Response.json(res, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    return errorResponse("INTERNAL_ERROR", "Failed to update product", 500);
  }
}
