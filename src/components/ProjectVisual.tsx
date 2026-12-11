import Image from "next/image";
import type { Project } from "@/data/site";

/** Visuel d'un projet : capture si disponible, sinon logos sur un fond à la couleur du projet. */
export default function ProjectVisual({
  project,
  priority = false,
  sizes = "(min-width: 1024px) 560px, 100vw",
  className = "",
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const glow = {
    background: `radial-gradient(circle at 30% 20%, ${project.color}55, transparent 60%), radial-gradient(circle at 80% 90%, ${project.color}33, transparent 55%), #0c0e15`,
  };

  if (project.cover) {
    return (
      <div className={`relative overflow-hidden ${className}`} style={glow}>
        <Image
          src={project.cover}
          alt={`Aperçu de ${project.title}`}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`} style={glow}>
      <div className="grid-bg absolute inset-0 opacity-60" />
      {project.logos.length > 0 ? (
        <div className="relative flex items-center gap-6 transition-transform duration-700 ease-out group-hover:scale-[1.06]">
          {project.logos.map((l) => (
            <div
              key={l.src}
              className="relative h-24 w-24 overflow-hidden rounded-[1.6rem] bg-white shadow-2xl shadow-black/50 ring-1 ring-white/20 sm:h-32 sm:w-32"
            >
              <Image src={l.src} alt={l.alt} fill sizes="128px" className="object-contain p-2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="relative text-center transition-transform duration-700 ease-out group-hover:scale-[1.06]">
          <div className="text-5xl font-semibold tracking-tight sm:text-6xl">{project.title}</div>
          <div className="mt-3 font-mono text-xs uppercase tracking-[0.3em] text-white/60">{project.tag}</div>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
    </div>
  );
}
