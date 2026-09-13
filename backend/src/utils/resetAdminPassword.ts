import "dotenv/config";
import bcrypt from "bcrypt";
import { prisma } from "../config/prisma";

async function resetAdminPassword() {
  const email = process.env.ADMIN_EMAIL;
  const plainPassword = process.env.ADMIN_PASSWORD;

  if (!email || !plainPassword) {
    throw new Error("ADMIN_EMAIL et ADMIN_PASSWORD doivent être définis dans le fichier .env.");
  }

  const admin = await prisma.admin.findUnique({ where: { email } });
  const password = await bcrypt.hash(plainPassword, 10);

  if (admin) {
    await prisma.admin.update({
      where: { email },
      data: { password, nom: process.env.ADMIN_NAME || admin.nom },
    });
    console.log("Mot de passe administrateur réinitialisé :", email);
    return;
  }

  await prisma.admin.create({
    data: { email, password, nom: process.env.ADMIN_NAME || "Administrateur YMS" },
  });
  console.log("Administrateur créé avec succès :", email);
}

resetAdminPassword()
  .catch((error) => console.error("Erreur :", error))
  .finally(() => prisma.$disconnect());
