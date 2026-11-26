/*
  Warnings:

  - You are about to drop the column `artifactPath` on the `Deployment` table. All the data in the column will be lost.
  - You are about to drop the column `cdnUrl` on the `Deployment` table. All the data in the column will be lost.
  - Added the required column `slug` to the `Deployment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Deployment" DROP COLUMN "artifactPath",
DROP COLUMN "cdnUrl",
ADD COLUMN     "slug" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Project" ALTER COLUMN "activeDeploymentId" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "Deployment_status_createdAt_idx" ON "Deployment"("status", "createdAt");
