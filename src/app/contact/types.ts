export type ContactField = "name" | "email" | "phone" | "company" | "subject" | "budget" | "message";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  values?: Partial<Record<ContactField, string>>;
};

export const projectTypes = [
  "Plateforme web / SaaS",
  "Application mobile",
  "Fintech / paiements",
  "DevOps / mise en production",
  "Conseil / audit",
  "Formation",
  "Autre",
];

export const budgets = [
  "Moins de 1 M FCFA (~1 500 €)",
  "1 – 5 M FCFA (1 500 – 7 600 €)",
  "5 – 15 M FCFA (7 600 – 23 000 €)",
  "Plus de 15 M FCFA (23 000 € +)",
  "À définir ensemble",
];
