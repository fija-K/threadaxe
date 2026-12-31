import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { db } from "@/lib/db";

export const auth = betterAuth({
  database: prismaAdapter(db as unknown as Parameters<typeof prismaAdapter>[0], {
    provider: "postgresql",
  }),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3001",
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
      },
    },
  },
});

export type Session = typeof auth.$Infer.Session;

export const AUTH_ROLES = {
  OWNER: "OWNER",
  STAFF: "STAFF",
  CUSTOMER: "customer",
} as const;

export type AuthRole = (typeof AUTH_ROLES)[keyof typeof AUTH_ROLES];

export function requireAuth(session: Session | null) {
  if (!session) {
    return { allowed: false, status: 401, code: "UNAUTHENTICATED" };
  }
  return { allowed: true, status: 200, code: null };
}

export function requireRole(
  session: Session | null,
  allowedRoles: AuthRole[]
) {
  if (!session) {
    return { allowed: false, status: 401, code: "UNAUTHENTICATED" };
  }
  if (!allowedRoles.includes(session.user.role as AuthRole)) {
    return {
      allowed: false,
      status: 403,
      code: "FORBIDDEN",
    };
  }
  return { allowed: true, status: 200, code: null };
}
