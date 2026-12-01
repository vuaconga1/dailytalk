/**
 * Local test helper: mark a PENDING payment PAID and activate the learner
 * (simulates what SePay webhook → recordTransfer does).
 *
 * Usage: npx tsx --env-file=.env scripts/apply-test-transfer.ts [CODE]
 */
import "dotenv/config";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../src/generated/prisma/client";
import { packageNameOf, planOf, type PlanId } from "../src/domain/payment";

const DAY_MS = 86_400_000;

async function main() {
  const codeArg = process.argv[2]?.toUpperCase();
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) throw new Error("DATABASE_URL missing");

  const prisma = new PrismaClient({ adapter: new PrismaNeon({ connectionString }) });

  try {
    const payment = codeArg
      ? await prisma.payment.findUnique({
          where: { code: codeArg },
          include: { user: { select: { email: true, status: true, accessEndsAt: true, activatedAt: true, name: true } } },
        })
      : await prisma.payment.findFirst({
          where: { status: { in: ["PENDING", "CLAIMED"] } },
          orderBy: { createdAt: "desc" },
          include: { user: { select: { email: true, status: true, accessEndsAt: true, activatedAt: true, name: true } } },
        });

    if (!payment) {
      console.error(codeArg ? `No payment ${codeArg}` : "No PENDING/CLAIMED payment");
      process.exit(1);
    }

    console.log(
      JSON.stringify(
        {
          code: payment.code,
          amount: payment.amount,
          status: payment.status,
          planId: payment.planId,
          email: payment.user.email,
          userStatus: payment.user.status,
        },
        null,
        2,
      ),
    );

    if (payment.status === "PAID") {
      console.log("Already PAID — nothing to do.");
      return;
    }

    const now = new Date();
    const transferId = `manual-test:${payment.code}:${Date.now()}`;
    const planId = (payment.planId === "email" ? "email" : "full") as PlanId;
    const plan = planOf(planId);
    const packageName = packageNameOf(planId);
    const channels = plan?.channels ?? (planId === "full" ? ["email", "zalo"] : ["email"]);
    const user = payment.user;
    const running = user.status === "ACTIVE" && (!user.accessEndsAt || user.accessEndsAt > now);
    const from = running && user.accessEndsAt ? user.accessEndsAt : now;

    await prisma.$transaction([
      prisma.bankTransfer.create({
        data: {
          id: transferId,
          paymentId: payment.id,
          amount: payment.amount,
          content: payment.code,
          reference: "local-test",
          raw: { source: "scripts/apply-test-transfer.ts" },
        },
      }),
      prisma.payment.update({
        where: { id: payment.id },
        data: { status: "PAID", paidAt: now },
      }),
      prisma.user.update({
        where: { id: payment.userId },
        data: {
          status: "ACTIVE",
          packageName,
          reminderChannels: channels,
          activatedAt: user.activatedAt ?? now,
          accessEndsAt: running && !user.accessEndsAt ? null : new Date(from.getTime() + payment.days * DAY_MS),
          lockAt: null,
        },
      }),
      prisma.staffNote.create({
        data: {
          learnerId: payment.userId,
          body: `Thanh toán QR test ${payment.amount.toLocaleString("vi-VN")} đ (mã ${payment.code}), kích hoạt thủ công ${packageName}.`,
        },
      }),
    ]);

    const updated = await prisma.user.findUnique({
      where: { id: payment.userId },
      select: { email: true, status: true, packageName: true, accessEndsAt: true },
    });
    console.log(JSON.stringify({ outcome: "paid", user: updated }, null, 2));
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
