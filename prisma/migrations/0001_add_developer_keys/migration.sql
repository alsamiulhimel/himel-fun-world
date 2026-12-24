CREATE TABLE "DeveloperKey" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "prefix" TEXT NOT NULL,
  "keyHash" TEXT NOT NULL,
  "userId" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "lastUsedAt" TIMESTAMP(3),
  "revokedAt" TIMESTAMP(3),
  CONSTRAINT "DeveloperKey_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "DeveloperKey_keyHash_key" ON "DeveloperKey"("keyHash");
CREATE INDEX "DeveloperKey_userId_createdAt_idx" ON "DeveloperKey"("userId", "createdAt");

ALTER TABLE "DeveloperKey"
  ADD CONSTRAINT "DeveloperKey_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "User"("id")
  ON DELETE CASCADE ON UPDATE CASCADE;
