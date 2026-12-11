import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/site";
import ProjectVisual from "@/components/ProjectVisual";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/projets/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projets/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${project.tagline}`,
      description: project.summary,
      images: project.cover ? [{ url: project.cover }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projets/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full opacity-30 blur-[140px]"
        style={{ background: project.color }}
      />

      <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-32 md:pt-40">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-ink"
        >
          ← Tous les projets
        </Link>

        <div className="mt-10 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
          <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span className="rounded-full border border-line px-3 py-1">{project.tag}</span>
        </div>

        <h1 data-reveal className="mt-6 text-[clamp(2.6rem,7vw,5.5rem)] font-semibold leading-[1.02] tracking-tight">
          {project.title}
        </h1>
        <p data-reveal className="mt-4 max-w-3xl text-2xl md:text-3xl" style={{ color: project.color }}>
          {project.tagline}
        </p>

        <div data-reveal className="mt-10 flex flex-wrap gap-4">
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-medium text-bg transition hover:bg-cyan"
            >
              Visiter {new URL(project.href).hostname} ↗
            </a>
          )}
          <Link
            href="/contact"
            className="rounded-full border border-line px-6 py-3 font-medium transition hover:border-ink"
          >
            Un projet similaire ?
          </Link>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-6">
        <div data-reveal className="rounded-[2rem] border border-line bg-surface p-3">
          <ProjectVisual
            project={project}
            priority
            sizes="(min-width: 1152px) 1128px, 100vw"
            className="aspect-[2/1] w-full rounded-[1.5rem]"
          />
        </div>
      </section>

      <section className="relative mx-auto grid max-w-6xl gap-16 px-6 py-24 lg:grid-cols-[1fr_20rem]">
        <div>
          <p data-reveal className="font-mono text-sm text-accent">
            Le projet
          </p>
          <div className="mt-6 space-y-6 text-lg leading-relaxed text-muted">
            {project.description.map((para, i) => (
              <p key={i} data-reveal className={i === 0 ? "text-xl text-ink md:text-2xl md:leading-snug" : ""}>
                {para}
              </p>
            ))}
          </div>

          <p data-reveal className="mt-16 font-mono text-sm text-accent">
            Fonctionnalités clés
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {project.features.map((f, i) => (
              <li
                key={f}
                data-reveal
                className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:bg-surface-2"
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[11px]"
                  style={{ background: `${project.color}22`, color: project.color }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pt-0.5">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div data-reveal className="rounded-3xl border border-line bg-surface p-6">
            <div className="font-mono text-xs uppercase tracking-widest text-muted">Mon rôle</div>
            <p className="mt-3 text-lg">{project.role}</p>
          </div>
          <div data-reveal className="rounded-3xl border border-line bg-surface p-6">
            <div className="font-mono text-xs uppercase tracking-widest text-muted">Stack</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-ink/80">
                  {s}
                </span>
              ))}
            </div>
          </div>
          {project.href && (
            <div data-reveal className="rounded-3xl border border-line bg-surface p-6">
              <div className="font-mono text-xs uppercase tracking-widest text-muted">En ligne</div>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="mt-3 block text-lg transition-colors hover:text-cyan"
              >
                {new URL(project.href).hostname} ↗
              </a>
            </div>
          )}
        </aside>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <Link
          href={`/projets/${next.slug}`}
          className="group flex flex-col justify-between gap-6 rounded-[2rem] border border-line bg-surface p-8 transition-colors hover:border-white/15 md:flex-row md:items-center md:p-12"
        >
          <div>
            <div className="font-mono text-sm text-muted">Projet suivant</div>
            <div className="mt-2 text-3xl font-semibold tracking-tight md:text-5xl">{next.title}</div>
            <div className="mt-2 text-muted">{next.tagline}</div>
          </div>
          <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-line text-2xl transition-all group-hover:translate-x-2 group-hover:border-ink">
            →
          </span>
        </Link>
      </section>
    </main>
  );
}
