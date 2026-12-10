-- AlterTable
-- Columnas añadidas por el plugin `username` de better-auth.
-- Se usa IF NOT EXISTS porque ya existen en la base actual (fueron
-- creadas fuera del historial de migraciones).
ALTER TABLE "user"
    ADD COLUMN IF NOT EXISTS "displayUsername" TEXT NOT NULL,
    ADD COLUMN IF NOT EXISTS "username" TEXT NOT NULL;
