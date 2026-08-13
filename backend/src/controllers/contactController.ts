import { Request, Response } from "express";
import { transporter } from "../config/mailer";

/**
 * POST /api/contact
 * Route PUBLIQUE (pas d'authentification).
 * Reçoit un message du formulaire de contact et l'envoie par email à YMS.
 */
export async function sendContactMessage(req: Request, res: Response) {
  try {
    const { nom, email, sujet, message } = req.body;

    if (!nom || !email || !message) {
      return res.status(400).json({ message: "Le nom, l'email et le message sont obligatoires." });
    }

    // Validation simple du format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Adresse email invalide." });
    }

    await transporter.sendMail({
      from: `"${nom}" <${process.env.GMAIL_USER}>`, // expéditeur technique = compte Gmail configuré
      replyTo: email, // permet à YMS de répondre directement au visiteur en cliquant "Répondre"
      to: process.env.CONTACT_RECEIVER_EMAIL,
      subject: sujet ? `[Contact YMS] ${sujet}` : "[Contact YMS] Nouveau message",
      text: `Nom : ${nom}\nEmail : ${email}\n\nMessage :\n${message}`,
      html: `
        <h3>Nouveau message depuis le site YMS</h3>
        <p><strong>Nom :</strong> ${nom}</p>
        <p><strong>Email :</strong> ${email}</p>
        <p><strong>Message :</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
      `,
    });

    res.status(200).json({ message: "Votre message a bien été envoyé." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de l'envoi du message." });
  }
}