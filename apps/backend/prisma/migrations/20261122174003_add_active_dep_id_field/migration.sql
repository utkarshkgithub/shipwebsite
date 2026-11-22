/*
  Warnings:

  - Added the required column `activeDeploymentId` to the `Project` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "activeDeploymentId" INTEGER NOT NULL;
