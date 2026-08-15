-- Ajoute la catégorie Partenariat, utilisable dans le panneau d'administration.
ALTER TYPE "OpportunityType" ADD VALUE IF NOT EXISTS 'PARTENARIAT';

-- Offre initiale, publiée automatiquement sur la page Opportunités.
INSERT INTO "opportunities" ("titre", "description", "type", "organisation", "lieu", "dateLimite", "lienCandidature", "statut", "updatedAt") VALUES
('Partenariat : construisons un projet ensemble', 'Associations, entreprises et acteurs engagés : imaginons une collaboration utile pour la jeunesse malgache.', 'PARTENARIAT', 'Youth Malagasy Service', 'Madagascar', NULL, '/contact', 'PUBLISHED', CURRENT_TIMESTAMP);
