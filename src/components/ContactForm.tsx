"use client";

import { useActionState } from "react";
import { sendContact } from "@/app/contact/actions";
import { budgets, projectTypes, type ContactField, type ContactState } from "@/app/contact/types";

const initialState: ContactState = { status: "idle" };

function FieldError({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-2 text-sm text-red-400">
      {text}
    </p>
  );
}

function Label({ htmlFor, children, optional }: { htmlFor?: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-baseline justify-between text-sm font-medium">
      {children}
      {optional && <span className="font-mono text-xs font-normal text-muted">facultatif</span>}
    </label>
  );
}

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initialState);
  const v = state.values ?? {};
  const err = (f: ContactField) => state.errors?.[f];
  const a11y = (f: ContactField) =>
    err(f) ? { "aria-invalid": true as const, "aria-describedby": `${f}-error` } : {};

  if (state.status === "success") {
    return (
      <div className="flex min-h-[32rem] flex-col items-center justify-center text-center" role="status">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-lime/15 text-3xl text-lime">✓</div>
        <h2 className="mt-6 text-3xl font-semibold">Message envoyé</h2>
        <p className="mt-3 max-w-sm text-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-6">
      {/* Champ piège anti-spam, invisible pour les humains */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Site web</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Nom complet</Label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            defaultValue={v.name}
            placeholder="Jean Dupont"
            className="field"
            {...a11y("name")}
          />
          <FieldError id="name-error" text={err("name")} />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            defaultValue={v.email}
            placeholder="jean@entreprise.com"
            className="field"
            {...a11y("email")}
          />
          <FieldError id="email-error" text={err("email")} />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone">Téléphone</Label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            maxLength={30}
            defaultValue={v.phone}
            placeholder="+237 6XX XXX XXX"
            className="field"
            {...a11y("phone")}
          />
          <FieldError id="phone-error" text={err("phone")} />
        </div>
        <div>
          <Label htmlFor="company" optional>
            Entreprise / organisation
          </Label>
          <input
            id="company"
            name="company"
            autoComplete="organization"
            maxLength={120}
            defaultValue={v.company}
            placeholder="Nom de votre structure"
            className="field"
            {...a11y("company")}
          />
          <FieldError id="company-error" text={err("company")} />
        </div>
      </div>

      <fieldset {...a11y("subject")}>
        <legend className="mb-3 text-sm font-medium">Type de projet</legend>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((t) => (
            <label key={t} className="cursor-pointer">
              <input
                type="radio"
                name="subject"
                value={t}
                defaultChecked={v.subject === t}
                required
                className="peer sr-only"
              />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm text-muted transition peer-checked:border-accent peer-checked:bg-accent/15 peer-checked:text-ink peer-focus-visible:ring-2 peer-focus-visible:ring-cyan hover:border-white/20 hover:text-ink">
                {t}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="subject-error" text={err("subject")} />
      </fieldset>

      <fieldset {...a11y("budget")}>
        <legend className="mb-3 flex w-full items-baseline justify-between text-sm font-medium">
          Budget estimé
          <span className="font-mono text-xs font-normal text-muted">facultatif</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {budgets.map((b) => (
            <label key={b} className="cursor-pointer">
              <input type="radio" name="budget" value={b} defaultChecked={v.budget === b} className="peer sr-only" />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm text-muted transition peer-checked:border-cyan peer-checked:bg-cyan/10 peer-checked:text-ink peer-focus-visible:ring-2 peer-focus-visible:ring-cyan hover:border-white/20 hover:text-ink">
                {b}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="budget-error" text={err("budget")} />
      </fieldset>

      <div>
        <Label htmlFor="message">Votre projet</Label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          maxLength={5000}
          defaultValue={v.message}
          placeholder="Contexte, objectifs, délais, ce qui existe déjà…"
          className="field resize-y"
          {...a11y("message")}
        />
        <FieldError id="message-error" text={err("message")} />
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-300">
          {state.message}
        </p>
      )}

      <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-muted">Vos informations servent uniquement à vous répondre.</p>
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-medium transition hover:shadow-[0_0_40px_-5px_var(--color-accent)] disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Envoi en cours…
            </>
          ) : (
            <>
              Envoyer le message
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
