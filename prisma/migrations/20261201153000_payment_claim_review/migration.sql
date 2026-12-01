-- Manual “đã chuyển khoản” claim + staff review (SePay path unchanged).
ALTER TYPE "ActivityAction" ADD VALUE IF NOT EXISTS 'PAYMENT_CLAIMED';

ALTER TYPE "PaymentStatus" ADD VALUE IF NOT EXISTS 'CLAIMED';

ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "claimedAt" TIMESTAMP(3);
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "reviewedAt" TIMESTAMP(3);
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "reviewedById" TEXT;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'Payment_reviewedById_fkey'
  ) THEN
    ALTER TABLE "Payment"
      ADD CONSTRAINT "Payment_reviewedById_fkey"
      FOREIGN KEY ("reviewedById") REFERENCES "User"("id")
      ON DELETE SET NULL ON UPDATE CASCADE;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS "Payment_status_claimedAt_idx" ON "Payment"("status", "claimedAt");
