/*
  Warnings:

  - The values [DRAFT] on the enum `EventStatus` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `categorie` on the `events` table. All the data in the column will be lost.
  - You are about to drop the column `lienInscription` on the `events` table. All the data in the column will be lost.
  - You are about to drop the column `nombrePlaces` on the `events` table. All the data in the column will be lost.
  - You are about to drop the column `organisateur` on the `events` table. All the data in the column will be lost.
  - You are about to drop the column `publie` on the `events` table. All the data in the column will be lost.
  - You are about to drop the column `boutonSecondaireLien` on the `hero` table. All the data in the column will be lost.
  - You are about to drop the column `boutonSecondaireTexte` on the `hero` table. All the data in the column will be lost.
  - You are about to drop the column `decouvrirLien` on the `hero` table. All the data in the column will be lost.
  - You are about to drop the column `decouvrirTexte` on the `hero` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `hero` table. All the data in the column will be lost.
  - You are about to drop the column `images` on the `hero` table. All the data in the column will be lost.
  - You are about to drop the column `introTitre` on the `hero` table. All the data in the column will be lost.
  - You are about to drop the column `sectionTitre` on the `hero` table. All the data in the column will be lost.
  - You are about to drop the column `categorie` on the `partners` table. All the data in the column will be lost.
  - You are about to drop the `become_partner` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "EventStatus_new" AS ENUM ('UPCOMING', 'ONGOING', 'COMPLETED', 'CANCELLED');
ALTER TABLE "public"."events" ALTER COLUMN "statut" DROP DEFAULT;
ALTER TABLE "events" ALTER COLUMN "statut" TYPE "EventStatus_new" USING ("statut"::text::"EventStatus_new");
ALTER TYPE "EventStatus" RENAME TO "EventStatus_old";
ALTER TYPE "EventStatus_new" RENAME TO "EventStatus";
DROP TYPE "public"."EventStatus_old";
ALTER TABLE "events" ALTER COLUMN "statut" SET DEFAULT 'UPCOMING';
COMMIT;

-- AlterTable
ALTER TABLE "events" DROP COLUMN "categorie",
DROP COLUMN "lienInscription",
DROP COLUMN "nombrePlaces",
DROP COLUMN "organisateur",
DROP COLUMN "publie",
ALTER COLUMN "statut" SET DEFAULT 'UPCOMING';

-- AlterTable
ALTER TABLE "hero" DROP COLUMN "boutonSecondaireLien",
DROP COLUMN "boutonSecondaireTexte",
DROP COLUMN "decouvrirLien",
DROP COLUMN "decouvrirTexte",
DROP COLUMN "description",
DROP COLUMN "images",
DROP COLUMN "introTitre",
DROP COLUMN "sectionTitre";

-- AlterTable
ALTER TABLE "partners" DROP COLUMN "categorie";

-- DropTable
DROP TABLE "become_partner";

-- DropEnum
DROP TYPE "PartnerCategory";
