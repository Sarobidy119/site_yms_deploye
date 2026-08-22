ALTER TABLE "media" ADD COLUMN "imageData" BYTEA;

-- Migre les images temporaires (data URL) déjà enregistrées par la version
-- précédente vers la colonne binaire, puis remplace leurs références par une
-- URL légère et cacheable.
UPDATE "media"
SET "imageData" = decode(split_part("url", ',', 2), 'base64'), "url" = ''
WHERE "url" LIKE 'data:image/%;base64,%';

UPDATE "about" a SET "image" = '/api/media/' || m."id"
FROM "media" m WHERE a."image" = 'data:image/webp;base64,' || encode(m."imageData", 'base64');
UPDATE "team_members" t SET "photo" = '/api/media/' || m."id"
FROM "media" m WHERE t."photo" = 'data:image/webp;base64,' || encode(m."imageData", 'base64');
UPDATE "services" s SET "image" = '/api/media/' || m."id"
FROM "media" m WHERE s."image" = 'data:image/webp;base64,' || encode(m."imageData", 'base64');
UPDATE "formations" f SET "image" = '/api/media/' || m."id"
FROM "media" m WHERE f."image" = 'data:image/webp;base64,' || encode(m."imageData", 'base64');
UPDATE "opportunities" o SET "image" = '/api/media/' || m."id"
FROM "media" m WHERE o."image" = 'data:image/webp;base64,' || encode(m."imageData", 'base64');
UPDATE "events" e SET "image" = '/api/media/' || m."id"
FROM "media" m WHERE e."image" = 'data:image/webp;base64,' || encode(m."imageData", 'base64');
UPDATE "partners" p SET "logo" = '/api/media/' || m."id"
FROM "media" m WHERE p."logo" = 'data:image/webp;base64,' || encode(m."imageData", 'base64');
UPDATE "hero" h SET "mediaUrl" = '/api/media/' || m."id"
FROM "media" m WHERE h."mediaUrl" = 'data:image/webp;base64,' || encode(m."imageData", 'base64');
