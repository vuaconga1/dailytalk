-- E-invoice request captured at checkout (details stored as JSON, delivery tracked separately).
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "invoiceRequested" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "invoice" JSONB;
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "invoiceSentAt" TIMESTAMP(3);

CREATE INDEX IF NOT EXISTS "Payment_invoiceRequested_createdAt_idx" ON "Payment"("invoiceRequested", "createdAt");
