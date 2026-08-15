-- CreateEnum
CREATE TYPE "HeroMediaType" AS ENUM ('IMAGE', 'VIDEO_UPLOAD', 'VIDEO_YOUTUBE');

-- CreateTable
CREATE TABLE "hero" (
    "id" SERIAL NOT NULL,
    "titre" TEXT NOT NULL,
    "sousTitre" TEXT,
    "mediaType" "HeroMediaType" NOT NULL DEFAULT 'IMAGE',
    "mediaUrl" TEXT,
    "boutonTexte" TEXT,
    "boutonLien" TEXT,
    "actif" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "hero_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "about" (
    "id" SERIAL NOT NULL,
    "titre" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "mission" TEXT,
    "vision" TEXT,
    "valeurs" TEXT,
    "image" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "about_pkey" PRIMARY KEY ("id")
);
