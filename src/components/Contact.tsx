import Link from "next/link";
import { site } from "@/data/site";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-32">
      <div className="gradient-border relative overflow-hidden rounded-[2rem] bg-surface p-10 text-center md:p-20">
        <div className="absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-accent/25 blur-[100px]" />
        <div className="grid-bg absolute inset-0 opacity-50" />
        <div className="relative">
          <p data-reveal className="font-mono text-sm text-accent">
            05 — Contact
          </p>
          <h2 data-reveal className="mx-auto mt-6 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            Un projet en tête ? <span className="text-gradient">Construisons-le.</span>
          </h2>
          <p data-reveal className="mx-auto mt-6 max-w-xl text-lg text-muted">
            Parlez-moi de votre besoin : je reviens vers vous sous 48 h avec une proposition claire.
          </p>
          <div data-reveal className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-medium transition hover:shadow-[0_0_40px_-5px_var(--color-accent)]"
            >
              Décrire mon projet
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
            <CopyEmail className="px-6 py-3.5" />
          </div>
          <div data-reveal className="mt-8 flex flex-wrap justify-center gap-6 font-mono text-sm text-muted">
            <a href={`mailto:${site.email}`} className="hover:text-ink">
              {site.email}
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:text-ink">
              LinkedIn ↗
            </a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-ink">
              {site.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
