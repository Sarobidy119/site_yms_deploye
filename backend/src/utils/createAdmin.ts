import bcrypt from "bcrypt";
import { prisma } from "../config/prisma";

/**
 * Script à exécuter UNE SEULE FOIS pour créer le compte admin unique.
 * Usage : npx ts-node src/utils/createAdmin.ts
 */
async function createAdmin() {
  const email = "admin@yms.mg"; // 🔧 change avec ton email
  const plainPassword = "MotDePasseTemporaire123"; // 🔧 change avec un vrai mot de passe fort
  const nom = "Administrateur YMS";

  const existing = await prisma.admin.findUnique({ where: { email } });
  if (existing) {
    console.log("⚠️ Un admin avec cet email existe déjà.");
    return;
  }

  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  const admin = await prisma.admin.create({
    data: { email, password: hashedPassword, nom },
  });

  console.log("✅ Admin créé avec succès :", admin.email);
}

createAdmin()
  .catch((error) => console.error("Erreur :", error))
  .finally(() => prisma.$disconnect());