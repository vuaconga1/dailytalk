import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function client(): PrismaClient {
  const existing = globalForPrisma.prisma;
  // Bust HMR cache when schema gained models the old singleton does not expose.
  if (existing && typeof (existing as { activityLog?: unknown }).activityLog !== "undefined") {
    return existing;
  }
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) throw new Error("DATABASE_URL chưa được cấu hình. Xem .env.example.");
  // PrismaPg works with Neon (TCP / pooler) and self-hosted Postgres on a VPS.
  const created = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
  // Cached on globalThis in every environment: survives dev HMR and reuses warm serverless instances.
  globalForPrisma.prisma = created;
  return created;
}

/** Connects on first use, so builds and pages that never query need no DATABASE_URL. */
export const prisma = new Proxy({} as PrismaClient, {
  get(_, prop) {
    const target = client();
    const value = Reflect.get(target, prop);
    return typeof value === "function" ? value.bind(target) : value;
  },
});
