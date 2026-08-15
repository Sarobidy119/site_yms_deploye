-- Populate only the new presentation fields for an existing Hero row.
-- Existing administrative values are deliberately left untouched.
ALTER TABLE "hero" ADD COLUMN IF NOT EXISTS "introTitre" TEXT;

UPDATE "hero"
SET
  "sectionTitre" = COALESCE("sectionTitre", 'Présentation YMS'),
  "introTitre" = COALESCE("introTitre", 'Qui sommes-nous ?'),
  "description" = COALESCE("description", 'Youth Malagasy Service (YMS) est une plateforme d''opportunités et de formation dédiée à la jeunesse de Madagascar. Inspirés par la richesse des talents locaux, nous agissons comme un tremplin pour développer vos compétences, vous offrir un accompagnement de qualité et concrétiser vos ambitions professionnelles et entrepreneuriales dès aujourd''hui.'),
  "images" = COALESCE("images", '["https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1280&h=720&q=80", "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=1280&h=720&q=80", "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1280&h=720&q=80"]'::jsonb),
  "boutonTexte" = COALESCE("boutonTexte", 'Explorer les opportunités'),
  "boutonLien" = COALESCE("boutonLien", '#opportunites'),
  "boutonSecondaireTexte" = COALESCE("boutonSecondaireTexte", 'Rejoindre la communauté'),
  "boutonSecondaireLien" = COALESCE("boutonSecondaireLien", '#inscription'),
  "decouvrirTexte" = COALESCE("decouvrirTexte", 'Découvrir YMS'),
  "decouvrirLien" = COALESCE("decouvrirLien", '#decouvrir')
WHERE "actif" = true;
