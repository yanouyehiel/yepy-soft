import Link from "next/link";
import { projects } from "@/data/site";
import ProjectVisual from "./ProjectVisual";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <p data-reveal className="font-mono text-sm text-accent">
        03 — Projets
      </p>
      <div className="mt-6 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 data-reveal className="max-w-3xl text-4xl font-semibold leading-tight md:text-5xl">
          Quelques réalisations <span className="text-gradient">récentes</span>.
        </h2>
        <p data-reveal className="max-w-sm text-muted">
          Des produits en production, de l&apos;éducation à la fintech. Cliquez sur un projet pour découvrir
          l&apos;étude de cas complète.
        </p>
      </div>

      <div className="mt-16 space-y-8">
        {projects.map((p, i) => {
          const reversed = i % 2 === 1;
          return (
            <article
              key={p.slug}
              data-reveal
              className="group relative grid overflow-hidden rounded-[2rem] border border-line bg-surface transition-colors duration-500 hover:border-white/15 lg:grid-cols-[1.15fr_1fr]"
            >
              {/* Halo à la couleur du projet */}
              <div
                aria-hidden
                className="pointer-events-none absolute -top-40 h-80 w-80 rounded-full opacity-0 blur-[110px] transition-opacity duration-700 group-hover:opacity-60"
                style={{ background: p.color, [reversed ? "right" : "left"]: "-6rem" }}
              />

              <Link
                href={`/projets/${p.slug}`}
                aria-label={`Étude de cas ${p.title}`}
                className={`relative block p-3 ${reversed ? "lg:order-2" : ""}`}
              >
                <ProjectVisual
                  project={p}
                  priority={i === 0}
                  className="aspect-[2/1] h-full w-full rounded-[1.5rem] lg:aspect-auto lg:min-h-80"
                />
              </Link>

              <div className="relative flex flex-col p-8 md:p-10">
                <div className="flex items-center justify-between gap-4 font-mono text-xs text-muted">
                  <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rounded-full border border-line px-3 py-1">{p.tag}</span>
                </div>

                <h3 className="mt-6 text-3xl font-semibold tracking-tight md:text-4xl">{p.title}</h3>
                <p className="mt-2 text-lg" style={{ color: p.color }}>
                  {p.tagline}
                </p>
                <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>

                <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-2">
                  {p.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex gap-2 text-ink/85">
                      <span aria-hidden className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: p.color }} />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {p.stack.slice(0, 5).map((s) => (
                    <span key={s} className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-muted">
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-5 pt-8">
                  <Link
                    href={`/projets/${p.slug}`}
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition hover:bg-cyan"
                  >
                    Voir l&apos;étude de cas
                    <span className="transition-transform group-hover/btn:translate-x-1">→</span>
                  </Link>
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-sm text-muted transition-colors hover:text-ink"
                    >
                      {new URL(p.href).hostname} ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
