import nodemailer from "nodemailer";

/**
 * Transporteur Nodemailer configuré pour envoyer des emails
 * via un compte Gmail (avec mot de passe d'application).
 */
export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});