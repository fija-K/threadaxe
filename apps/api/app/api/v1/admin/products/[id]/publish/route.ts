import { NextRequest } from "next/server";
import { db } from "@/lib/db";
import { auth, requireRole, AUTH_ROLES } from "@/lib/auth";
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

async function getSession(req: NextRequest) {
  return await auth.api.getSession({ headers: req.headers });
}

export async function POST(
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
