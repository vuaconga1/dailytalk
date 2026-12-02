-- Cache of doanhnghiep.vn company suggestions by tax code (invoice autofill).
CREATE TABLE IF NOT EXISTS "TaxLookupCache" (
    "taxCode" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "status" TEXT,
    "fetchedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "TaxLookupCache_pkey" PRIMARY KEY ("taxCode")
);

CREATE INDEX IF NOT EXISTS "TaxLookupCache_fetchedAt_idx" ON "TaxLookupCache"("fetchedAt");
