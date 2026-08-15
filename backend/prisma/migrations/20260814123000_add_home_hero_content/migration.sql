-- Keep existing content intact while adding the fields used by the public home hero.
ALTER TABLE "hero"
  ADD COLUMN IF NOT EXISTS "sectionTitre" TEXT,
  ADD COLUMN IF NOT EXISTS "description" TEXT,
  ADD COLUMN IF NOT EXISTS "images" JSONB,
  ADD COLUMN IF NOT EXISTS "boutonSecondaireTexte" TEXT,
  ADD COLUMN IF NOT EXISTS "boutonSecondaireLien" TEXT,
  ADD COLUMN IF NOT EXISTS "decouvrirTexte" TEXT,
  ADD COLUMN IF NOT EXISTS "decouvrirLien" TEXT;

-- Idempotent initial data: insert only when the Hero table is empty.
INSERT INTO "hero" (
  "titre", "sousTitre", "sectionTitre", "description", "images", "mediaType",
  "boutonTexte", "boutonLien", "boutonSecondaireTexte", "boutonSecondaireLien",
  "decouvrirTexte", "decouvrirLien", "actif", "updatedAt"
)
SELECT
  'Qui sommes-nous ?',
  NULL,
  'Présentation YMS',
  'Youth Malagasy Service (YMS) est une plateforme d''opportunités et de formation dédiée à la jeunesse de Madagascar. Inspirés par la richesse des talents locaux, nous agissons comme un tremplin pour développer vos compétences, vous offrir un accompagnement de qualité et concrétiser vos ambitions professionnelles et entrepreneuriales dès aujourd''hui.',
  '["https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1280&h=720&q=80", "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1280&h=720&q=80", "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1280&h=720&q=80"]'::jsonb,
  'IMAGE'::"HeroMediaType",
  'Explorer les opportunités', '#opportunites', 'Rejoindre la communauté', '#inscription',
  'Découvrir YMS', '#decouvrir', true, CURRENT_TIMESTAMP
WHERE NOT EXISTS (SELECT 1 FROM "hero");
