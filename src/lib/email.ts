import "server-only";
import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";

const user = process.env.GMAIL_USER;
const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");

export function isEmailConfigured() {
  return process.env.RESERVATION_EMAIL_ENABLED === "true" && Boolean(user && pass);
}

export function reservationRecipient() {
  return process.env.RESERVATION_EMAIL_TO || siteConfig.email || user || "";
}

let mailer: { send: (options: MailOptions) => Promise<unknown> } | null = null;

interface MailOptions {
  to: string;
  replyTo?: string;
  subject: string;
  text: string;
  html: string;
}

function getMailer() {
  if (!user || !pass) throw new Error("Email is not configured");
  if (!mailer) {
    const transport = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user, pass } });
    const from = { name: `${siteConfig.name} Website`, address: user };
    mailer = { send: (options) => transport.sendMail({ from, ...options }) };
  }
  return mailer;
}

export async function sendMail(options: MailOptions) {
  await getMailer().send(options);
}
