-- Contenu de démonstration visible sur les nouvelles pages publiques.
INSERT INTO "formations" ("titre", "description", "formateur", "date", "duree", "lieu", "image", "lienInscription", "statut", "updatedAt")
SELECT data."titre", data."description", data."formateur", data."date"::timestamp, data."duree", data."lieu", data."image", '/contact', 'PUBLISHED', CURRENT_TIMESTAMP
FROM (VALUES
  ('Prendre la parole avec impact', 'Une formation pratique pour gagner en confiance, structurer vos idées et faire entendre votre voix.', 'Nadia Rakoto', '2026-09-18', '2 jours', 'Antananarivo', 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85'),
  ('Créer du contenu qui vous ressemble', 'Découvrez les fondamentaux de la photo, de la vidéo et de la narration pour raconter vos projets.', 'Tiana Andriam', '2026-10-03', '3 jours', 'YMS Studio', 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=1200&q=85'),
  ('Lancer son projet créatif', 'Passez de l’idée à l’action : positionnement, réseau et outils concrets pour démarrer.', 'Miora Randria', '2026-10-22', '1 journée', 'Antananarivo', 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85')
) AS data("titre", "description", "formateur", "date", "duree", "lieu", "image")
WHERE NOT EXISTS (SELECT 1 FROM "formations" formation WHERE formation."titre" = data."titre");

INSERT INTO "events" ("titre", "description", "date", "heure", "lieu", "organisateur", "categorie", "nombrePlaces", "lienInscription", "image", "statut", "publie", "updatedAt")
SELECT data."titre", data."description", data."date"::timestamp, data."heure", data."lieu", 'Youth Malagasy Service', data."categorie", data."places", '/contact', data."image", 'UPCOMING', true, CURRENT_TIMESTAMP
FROM (VALUES
  ('YMS Creative Forum', 'Une journée pour rencontrer les talents, professionnels et initiatives qui font bouger la création à Madagascar.', '2026-09-26', '09:00', 'Novotel Convention & Spa', 'Forum', 180, 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85'),
  ('Atelier : imaginer sa marque', 'Un atelier collaboratif pour donner une identité claire, forte et personnelle à votre projet.', '2026-10-10', '14:00', 'YMS Studio', 'Atelier', 35, 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85'),
  ('Scène ouverte YMS', 'Artistes, danseurs, voix et projets créatifs : une soirée pour se rencontrer et partager son énergie.', '2026-11-07', '17:30', 'Alliance Française Andavamamba', 'Culture', 220, 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85')
) AS data("titre", "description", "date", "heure", "lieu", "categorie", "places", "image")
WHERE NOT EXISTS (SELECT 1 FROM "events" event WHERE event."titre" = data."titre");
