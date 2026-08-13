/*
  Warnings:

  - Added the required column `categorie` to the `partners` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "PartnerCategory" AS ENUM ('ENTREPRISE', 'INSTITUTIONNEL', 'EDUCATIF');

-- AlterTable
ALTER TABLE "partners"
ADD COLUMN "categorie" "PartnerCategory" NOT NULL DEFAULT 'ENTREPRISE';

-- AlterTable
ALTER TABLE "services" ALTER COLUMN "type" DROP DEFAULT;

-- CreateTable
CREATE TABLE "become_partner" (
    "id" SERIAL NOT NULL,
    "titre" TEXT NOT NULL,
    "description" TEXT,
    "boutonTexte" TEXT,
    "boutonLien" TEXT,
    "actif" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "become_partner_pkey" PRIMARY KEY ("id")
);
