CREATE TABLE "MissionChatMessage" (
  "id" TEXT NOT NULL,
  "organizationId" TEXT NOT NULL,
  "missionId" TEXT NOT NULL,
  "authorId" TEXT NOT NULL,
  "authorKind" TEXT NOT NULL CHECK ("authorKind" IN ('DISPATCH', 'DRIVER')),
  "body" TEXT NOT NULL,
  "imageBytes" BYTEA,
  "imageMime" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "MissionChatMessage_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "MissionChatMessage_missionId_fkey" FOREIGN KEY ("missionId") REFERENCES "Mission"("id") ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE INDEX "MissionChatMessage_organizationId_missionId_createdAt_id_idx"
  ON "MissionChatMessage"("organizationId", "missionId", "createdAt", "id");
