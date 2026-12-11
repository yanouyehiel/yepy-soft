import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[80vh] items-center justify-center overflow-hidden px-6 pt-16">
      <div className="grid-bg absolute inset-0" />
      <div className="relative text-center">
        <p className="font-mono text-sm text-accent">Erreur 404</p>
        <h1 className="mt-4 text-[clamp(4rem,14vw,10rem)] font-semibold leading-none tracking-tight text-gradient">
          Perdu ?
        </h1>
        <p className="mt-6 text-lg text-muted">Cette page n&apos;existe pas (ou plus).</p>
        <Link
          href="/"
          className="mt-10 inline-flex rounded-full bg-ink px-7 py-3.5 font-medium text-bg transition hover:bg-cyan"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </main>
  );
}
