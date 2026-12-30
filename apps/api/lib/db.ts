import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createClient() {
  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error"] : ["error"],
  });
}

let clientInstance: PrismaClient | undefined;

export const db = new Proxy({} as PrismaClient, {
  get(_, prop: keyof PrismaClient) {
    if (!clientInstance) {
      clientInstance =
        globalForPrisma.prisma ??
        createClient();
      if (process.env.NODE_ENV !== "production") {
        globalForPrisma.prisma = clientInstance;
      }
    }
    return clientInstance[prop];
  },
});
