-- AlterEnum
ALTER TYPE "EventStatus" ADD VALUE 'DRAFT';

-- AlterTable
ALTER TABLE "events" ADD COLUMN     "categorie" TEXT,
ADD COLUMN     "lienInscription" TEXT,
ADD COLUMN     "nombrePlaces" INTEGER,
ADD COLUMN     "organisateur" TEXT,
ADD COLUMN     "publie" BOOLEAN NOT NULL DEFAULT false,
ALTER COLUMN "statut" SET DEFAULT 'DRAFT';
