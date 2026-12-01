/** Quick read of recent payments + transfers. npx tsx --env-file=.env scripts/check-payment-health.ts */
import "dotenv/config";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../src/generated/prisma/client";

async function main() {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) throw new Error("DATABASE_URL missing");
  const prisma = new PrismaClient({ adapter: new PrismaNeon({ connectionString }) });
  try {
    const [payments, transfers] = await Promise.all([
      prisma.payment.findMany({
        orderBy: { createdAt: "desc" },
        take: 8,
        include: { user: { select: { email: true, status: true } }, transfers: true },
      }),
      prisma.bankTransfer.findMany({ orderBy: { createdAt: "desc" }, take: 8 }),
    ]);
    console.log(
      JSON.stringify(
        {
          appUrl: process.env.APP_URL ?? null,
          paymentEnabled: process.env.PAYMENT_ENABLED ?? null,
          sepayKeySet: Boolean(process.env.SEPAY_WEBHOOK_KEY?.trim()),
          payments: payments.map((p) => ({
            code: p.code,
            amount: p.amount,
            status: p.status,
            planId: p.planId,
            email: p.user.email,
            userStatus: p.user.status,
            claimedAt: p.claimedAt,
            paidAt: p.paidAt,
            transferIds: p.transfers.map((t) => t.id),
          })),
          transfers: transfers.map((t) => ({
            id: t.id,
            amount: t.amount,
            content: t.content,
            paymentId: t.paymentId,
            createdAt: t.createdAt,
          })),
        },
        null,
        2,
      ),
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
