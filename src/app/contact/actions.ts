"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { site } from "@/data/site";
import { budgets, projectTypes, type ContactState, type ContactField } from "./types";

const LIMITS = { name: 100, email: 200, company: 120, subject: 80, budget: 40, message: 5000 };

// Limite simple anti-spam : 5 envois par IP toutes les 10 minutes (mémoire du serveur).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function str(formData: FormData, key: string) {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: str(formData, "name"),
    email: str(formData, "email"),
    company: str(formData, "company"),
    subject: str(formData, "subject"),
    budget: str(formData, "budget"),
    message: str(formData, "message"),
  };

  // Champ piège invisible : rempli uniquement par les robots.
  if (str(formData, "website")) {
    return { status: "success", message: "Merci, votre message a bien été envoyé." };
  }

  const errors: Partial<Record<ContactField, string>> = {};
  if (values.name.length < 2) errors.name = "Indiquez votre nom.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Adresse email invalide.";
  if (!projectTypes.includes(values.subject)) errors.subject = "Choisissez un type de projet.";
  if (values.budget && !budgets.includes(values.budget)) errors.budget = "Budget invalide.";
  if (values.message.length < 20) errors.message = "Décrivez votre besoin en quelques phrases (20 caractères minimum).";
  for (const [k, max] of Object.entries(LIMITS) as [ContactField, number][]) {
    if (values[k].length > max) errors[k] = `${max} caractères maximum.`;
  }
  if (Object.keys(errors).length) {
    return { status: "error", message: "Merci de corriger les champs indiqués.", errors, values };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "inconnue";
  if (rateLimited(ip)) {
    return {
      status: "error",
      message: "Trop de messages envoyés. Réessayez dans quelques minutes.",
      values,
    };
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error("[contact] SMTP non configuré : définissez SMTP_HOST, SMTP_USER et SMTP_PASS.");
    return {
      status: "error",
      message: `L'envoi est momentanément indisponible. Écrivez-moi directement à ${site.email}.`,
      values,
    };
  }

  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const rows: [string, string][] = [
    ["Nom", values.name],
    ["Email", values.email],
    ["Entreprise", values.company || "—"],
    ["Type de projet", values.subject],
    ["Budget", values.budget || "—"],
  ];

  try {
    await transporter.sendMail({
      from: `"${site.brand} — Contact" <${process.env.SMTP_FROM ?? SMTP_USER}>`,
      to: process.env.CONTACT_TO ?? site.email,
      replyTo: { name: values.name, address: values.email },
      subject: `[${site.brand}] ${values.subject} — ${values.name}`,
      text: `${rows.map(([k, v]) => `${k} : ${v}`).join("\n")}\n\n${values.message}`,
      html: `
        <div style="font-family:system-ui,sans-serif;font-size:15px;color:#111">
          <h2 style="margin:0 0 16px">Nouveau message depuis ${escapeHtml(site.brand)}</h2>
          <table style="border-collapse:collapse;margin-bottom:16px">
            ${rows
              .map(
                ([k, v]) =>
                  `<tr><td style="padding:4px 16px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><strong>${escapeHtml(v)}</strong></td></tr>`,
              )
              .join("")}
          </table>
          <div style="white-space:pre-wrap;line-height:1.6;padding:16px;background:#f5f5f7;border-radius:8px">${escapeHtml(values.message)}</div>
        </div>`,
    });
  } catch (err) {
    console.error("[contact] Échec de l'envoi :", err);
    return {
      status: "error",
      message: `L'envoi a échoué. Réessayez ou écrivez-moi directement à ${site.email}.`,
      values,
    };
  }

  return {
    status: "success",
    message: `Merci ${values.name.split(" ")[0]}, votre message est bien arrivé. Je vous réponds sous 48 h.`,
  };
}
