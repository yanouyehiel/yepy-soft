"use client";

import { useState } from "react";
import { site } from "@/data/site";

export default function CopyEmail({ className = "" }: { className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(site.email);
          setDone(true);
          setTimeout(() => setDone(false), 1800);
        } catch {
          window.location.href = `mailto:${site.email}`;
        }
      }}
      className={`rounded-full border border-line px-5 py-2.5 font-mono text-sm transition hover:border-ink ${className}`}
    >
      <span aria-live="polite">{done ? "Copié ✓" : "Copier l'email"}</span>
    </button>
  );
}
