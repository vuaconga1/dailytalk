-- Add target language ("en" | "zh") to ShadowingExercise for multi-language catalog tabs.
ALTER TABLE "ShadowingExercise" ADD COLUMN IF NOT EXISTS "language" TEXT NOT NULL DEFAULT 'en';
CREATE INDEX IF NOT EXISTS "ShadowingExercise_status_language_order_idx" ON "ShadowingExercise"("status", "language", "order");
