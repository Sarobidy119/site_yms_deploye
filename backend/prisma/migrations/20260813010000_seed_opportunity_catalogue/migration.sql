-- Catalogue d'opportunités prêt à afficher, sur le même principe que les données initiales de Services.
-- Chaque offre reste modifiable ou supprimable depuis /admin/opportunities.
UPDATE "opportunities"
SET "image" = CASE "titre"
  WHEN 'Casting : visages de la nouvelle campagne YMS' THEN 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85'
  WHEN 'Stage en communication digitale' THEN 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=85'
  WHEN 'Formation : prendre la parole avec impact' THEN 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85'
  WHEN 'Devenez bénévole sur nos événements' THEN 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=85'
  WHEN 'Partenariat : construisons un projet ensemble' THEN 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=900&q=85'
  ELSE "image"
END;

INSERT INTO "opportunities" ("titre", "description", "type", "organisation", "lieu", "dateLimite", "lienCandidature", "image", "statut", "updatedAt")
SELECT data."titre", data."description", data."type"::"OpportunityType", data."organisation", data."lieu", data."dateLimite"::timestamp, '/contact', data."image", 'PUBLISHED', CURRENT_TIMESTAMP
FROM (
  VALUES
    ('Stage : assistant·e production audiovisuelle', 'Découvrez les coulisses d’un tournage et accompagnez notre équipe de la préparation au montage.', 'STAGE', 'Youth Malagasy Service', 'Antananarivo', '2026-11-18 23:59:59', 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=900&q=85'),
    ('Casting danse : scène YMS', 'Nous recherchons des danseuses et danseurs énergiques pour nos prochaines créations scéniques.', 'CONCOURS', 'YMS Studio', 'Antananarivo', '2026-11-25 23:59:59', 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=900&q=85'),
    ('Formation : initiation à la photographie', 'Apprenez à cadrer, raconter une histoire et maîtriser la lumière au cours d’un atelier pratique.', 'PROGRAMME', 'YMS Academy', 'Antananarivo', '2026-12-05 23:59:59', 'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=900&q=85'),
    ('Bénévolat : équipe accueil & orientation', 'Accueillez les participants et contribuez à une expérience fluide lors de nos grands rendez-vous.', 'VOLONTARIAT', 'Youth Malagasy Service', 'Antananarivo', '2026-11-12 23:59:59', 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85'),
    ('Appel à talents : créateurs de contenu', 'Proposez votre regard, votre voix et vos idées pour participer à de futures productions YMS.', 'EMPLOI', 'Youth Malagasy Service', 'À distance · Madagascar', '2026-12-12 23:59:59', 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=900&q=85'),
    ('Bourse : parcours leadership jeunesse', 'Un accompagnement pour les jeunes porteurs de projets qui souhaitent développer leur impact local.', 'BOURSE', 'YMS Academy', 'Madagascar', '2026-12-20 23:59:59', 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=85')
) AS data("titre", "description", "type", "organisation", "lieu", "dateLimite", "image")
WHERE NOT EXISTS (SELECT 1 FROM "opportunities" opportunity WHERE opportunity."titre" = data."titre");
