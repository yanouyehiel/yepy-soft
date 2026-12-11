"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

const links = [
  { href: "/#about", label: "À propos" },
  { href: "/#services", label: "Services" },
  { href: "/#projects", label: "Projets" },
  { href: "/#process", label: "Méthode" },
];

export default function Header() {
  const bar = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const update = () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      setScrolled(h.scrollTop > 8);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? "border-line bg-bg/75 backdrop-blur-xl" : "border-transparent"
      }`}
    >
      <div
        ref={bar}
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-accent to-cyan"
        style={{ transform: "scaleX(0)" }}
      />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 font-mono text-sm tracking-tight">
          <Image src="/brand/logo-white.png" alt="" width={22} height={30} priority className="h-7 w-auto" />
          <span>
          <span className="text-accent">&lt;</span>
          {site.brand}
          <span className="text-accent">/&gt;</span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 text-sm text-muted md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="transition-colors hover:text-ink">
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className="rounded-full bg-ink px-4 py-2 font-medium text-bg transition hover:bg-cyan"
          >
            Me contacter
          </Link>
        </nav>

        <button
          className="relative h-10 w-10 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          <span
            className={`absolute left-2 right-2 h-px bg-ink transition-transform duration-300 ${
              open ? "top-1/2 rotate-45" : "top-[40%]"
            }`}
          />
          <span
            className={`absolute left-2 right-2 h-px bg-ink transition-transform duration-300 ${
              open ? "top-1/2 -rotate-45" : "top-[60%]"
            }`}
          />
        </button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Navigation mobile"
        className={`grid overflow-hidden border-line transition-[grid-template-rows] duration-300 md:hidden ${
          open ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <div className="flex flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-lg text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-full bg-ink px-5 py-3 text-center font-medium text-bg"
            >
              Me contacter
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
