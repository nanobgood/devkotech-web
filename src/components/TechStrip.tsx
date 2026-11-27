"use client";

import type { Dictionary } from "@/lib/i18n/dictionaries";
import { NetSuiteWordmark, OdooWordmark } from "./icons/BrandMarks";

const logos = [
  { src: "/tech/nextjs.svg", alt: "Next.js", w: 90 },
  { src: "/tech/react.svg", alt: "React", w: 72 },
  { src: "/tech/nodedotjs.svg", alt: "Node.js", w: 72 },
  { src: "/tech/aws.svg", alt: "AWS", w: 64 },
  { src: "/tech/docker.svg", alt: "Docker", w: 72 },
  { src: "/tech/postgresql.svg", alt: "PostgreSQL", w: 88 },
];

export function TechStrip({ dict }: { dict: Dictionary }) {
  return (
    <section
      className="border-y border-white/5 bg-ink-soft/40 py-10"
      aria-label={dict.tech.title}
    >
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.22em] text-mist">
        {dict.tech.title}
      </p>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-6 px-4 sm:px-6">
        <div className="flex items-center gap-2 rounded-xl border border-electric/20 bg-electric/5 px-3 py-2 text-mist-soft shadow-glow">
          <NetSuiteWordmark className="h-6 w-auto" />
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-electric/20 bg-electric/5 px-3 py-2 text-mist-soft shadow-glow">
          <OdooWordmark className="h-6 w-auto" />
        </div>
        {logos.map((logo) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={logo.alt}
            src={logo.src}
            alt={logo.alt}
            width={logo.w}
            height={24}
            className="h-6 w-auto opacity-70 invert grayscale"
          />
        ))}
      </div>
    </section>
  );
}
