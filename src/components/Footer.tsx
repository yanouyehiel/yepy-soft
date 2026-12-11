import Image from "next/image";
import Link from "next/link";
import { projects, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 pb-8 pt-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-3 font-mono text-sm">
            <Image src="/brand/logo-white.png" alt="" width={29} height={40} className="h-10 w-auto" />
            <span>
              <span className="text-accent">&lt;</span>
              {site.brand}
              <span className="text-accent">/&gt;</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            {site.name} — {site.title}. Plateformes web, mobiles et fintech, du cadrage à la production.
          </p>
        </div>
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-muted">Projets</div>
          <ul className="mt-4 space-y-2 text-sm">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projets/${p.slug}`} className="text-ink/80 transition-colors hover:text-cyan">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-muted">Contact</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/contact" className="text-ink/80 transition-colors hover:text-cyan">
                Formulaire de contact
              </Link>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="break-all text-ink/80 transition-colors hover:text-cyan">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="text-ink/80 transition-colors hover:text-cyan">
                LinkedIn ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>Conçu avec Next.js, Tailwind & GSAP</span>
      </div>
    </footer>
  );
}
