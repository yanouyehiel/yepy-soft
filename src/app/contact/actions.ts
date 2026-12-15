"use server";

import { headers } from "next/headers";
import { site } from "@/data/site";
import { budgets, projectTypes, type ContactState, type ContactField } from "./types";

const LIMITS = { name: 100, email: 200, phone: 30, company: 120, subject: 80, budget: 40, message: 5000 };

// API GESCo, qui se charge de l'envoi du mail (surchargeable en local via GESCO_API_URL).
const API_URL = (process.env.GESCO_API_URL || "https://api.gesco-app.com/v2").replace(/\/+$/, "");
const API_TIMEOUT_MS = 15_000;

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

function str(formData: FormData, key: string) {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: str(formData, "name"),
    email: str(formData, "email"),
    phone: str(formData, "phone"),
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
  // Chiffres et séparateurs usuels, 8 à 15 chiffres (norme E.164).
  if (!values.phone) {
    errors.phone = "Indiquez votre numéro de téléphone.";
  } else if (!/^\+?[\d\s().-]+$/.test(values.phone) || !/^\d{8,15}$/.test(values.phone.replace(/\D/g, ""))) {
    errors.phone = "Numéro de téléphone invalide.";
  }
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

  try {
    const res = await fetch(`${API_URL}/email/portfolio-contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      cache: "no-store",
      signal: AbortSignal.timeout(API_TIMEOUT_MS),
    });

    if (res.status === 400) {
      const body = (await res.json().catch(() => null)) as {
        data?: { errors?: Partial<Record<ContactField, string>> };
      } | null;
      const apiErrors = body?.data?.errors;
      if (apiErrors) {
        return { status: "error", message: "Merci de corriger les champs indiqués.", errors: apiErrors, values };
      }
    }
    if (!res.ok) throw new Error(`Réponse ${res.status} de l'API`);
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
