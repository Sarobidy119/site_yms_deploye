-- Restore fields and models still required by the current Prisma schema.
CREATE TYPE "PartnerCategory" AS ENUM ('ENTREPRISE', 'INSTITUTIONNEL', 'EDUCATIF');

ALTER TYPE "EventStatus" ADD VALUE 'DRAFT';

ALTER TABLE "events"
  ADD COLUMN "categorie" TEXT,
  ADD COLUMN "lienInscription" TEXT,
  ADD COLUMN "nombrePlaces" INTEGER,
  ADD COLUMN "organisateur" TEXT,
  ADD COLUMN "publie" BOOLEAN NOT NULL DEFAULT false,
  ALTER COLUMN "statut" SET DEFAULT 'DRAFT';

ALTER TABLE "hero"
  ADD COLUMN "boutonSecondaireLien" TEXT,
  ADD COLUMN "boutonSecondaireTexte" TEXT,
  ADD COLUMN "decouvrirLien" TEXT,
  ADD COLUMN "decouvrirTexte" TEXT,
  ADD COLUMN "description" TEXT,
  ADD COLUMN "images" JSONB,
  ADD COLUMN "introTitre" TEXT,
  ADD COLUMN "sectionTitre" TEXT;

ALTER TABLE "partners"
  ADD COLUMN "categorie" "PartnerCategory" NOT NULL DEFAULT 'ENTREPRISE';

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

CREATE TABLE "team_members" (
  "id" SERIAL NOT NULL,
  "nom" TEXT NOT NULL,
  "prenom" TEXT NOT NULL,
  "poste" TEXT NOT NULL,
  "photo" TEXT,
  "linkedin" TEXT,
  "bio" TEXT,
  "ordre" INTEGER NOT NULL DEFAULT 0,
  "statut" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "team_members_pkey" PRIMARY KEY ("id")
);
