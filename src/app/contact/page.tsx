import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description:
    "Parlez-moi de votre projet web, mobile, fintech ou DevOps : je vous réponds sous 48 h avec une proposition claire.",
};

const steps = [
  { t: "Vous décrivez votre besoin", d: "Quelques lignes suffisent pour démarrer." },
  { t: "On échange 30 minutes", d: "Appel ou visio pour cadrer objectifs et contraintes." },
  { t: "Je vous fais une proposition", d: "Périmètre, planning et budget, sans jargon." },
];

export default function ContactPage() {
  return (
    <main className="relative overflow-hidden">
      <div className="grid-bg absolute inset-x-0 top-0 h-[40rem]" />
      <div
        aria-hidden
        className="orb pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-accent/25 blur-[120px]"
      />
      <div
        aria-hidden
        className="orb pointer-events-none absolute -right-32 top-96 h-96 w-96 rounded-full bg-cyan/15 blur-[120px]"
      />

      <section className="relative mx-auto max-w-6xl px-6 pb-24 pt-32 md:pt-40">
        <p data-reveal className="font-mono text-sm text-accent">
          Contact
        </p>
        <h1 data-reveal className="mt-6 max-w-3xl text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[1.05] tracking-tight">
          Un projet en tête ? <span className="text-gradient">Construisons-le.</span>
        </h1>
        <p data-reveal className="mt-6 max-w-xl text-lg text-muted">
          Parlez-moi de votre besoin : je reviens vers vous sous 48 h avec une proposition claire.
        </p>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_22rem]">
          <div data-reveal className="gradient-border rounded-[2rem] bg-surface/80 p-6 backdrop-blur sm:p-10">
            <ContactForm />
          </div>

          <aside className="space-y-4">
            <div data-reveal className="rounded-3xl border border-line bg-surface p-6">
              <div className="font-mono text-xs uppercase tracking-widest text-muted">Écrire directement</div>
              <a href={`mailto:${site.email}`} className="mt-3 block break-all text-lg transition-colors hover:text-cyan">
                {site.email}
              </a>
              <CopyEmail className="mt-4" />
            </div>

            <div data-reveal className="rounded-3xl border border-line bg-surface p-6">
              <div className="font-mono text-xs uppercase tracking-widest text-muted">Ailleurs</div>
              <ul className="mt-3 space-y-2">
                <li>
                  <a href={site.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-cyan">
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-cyan">
                    {site.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2 text-muted">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-lime" />
                  Basé au {site.location} · missions à distance
                </li>
              </ul>
            </div>

            <div data-reveal className="rounded-3xl border border-line bg-surface p-6">
              <div className="font-mono text-xs uppercase tracking-widest text-muted">La suite</div>
              <ol className="mt-4 space-y-5">
                {steps.map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent font-mono text-[10px]">
                      {i + 1}
                    </span>
                    <div>
                      <div className="font-medium">{s.t}</div>
                      <div className="text-sm text-muted">{s.d}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
