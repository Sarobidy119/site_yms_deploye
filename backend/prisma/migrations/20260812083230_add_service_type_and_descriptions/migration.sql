/*
  Warnings:

  - Added the required column `type` to the `services` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "services" ADD COLUMN     "description1" TEXT,
ADD COLUMN     "description2" TEXT,
ADD COLUMN     "description3" TEXT,
ADD COLUMN     "type" TEXT NOT NULL DEFAULT 'Général';