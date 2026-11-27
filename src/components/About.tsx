"use client";

import { BadgeCheck, Code2, Search } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { CtaButton } from "./CtaButton";
import { IconBadge, NetSuiteMark, OdooMark } from "./icons/BrandMarks";

type Props = {
  dict: Dictionary;
  onCta: () => void;
};

export function About({ dict, onCta }: Props) {
  const icons = [
    <span key="erp" className="inline-flex items-center gap-1">
      <NetSuiteMark size={18} />
      <OdooMark size={18} />
    </span>,
    <Code2 key="dev" size={22} className="text-electric-bright" />,
    <Search key="seo" size={22} className="text-electric-bright" />,
  ];

  return (
    <section id={dict.about.id} className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-electric-bright">
          <BadgeCheck size={14} aria-hidden />
          {dict.about.kicker}
        </p>
        <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold text-white sm:text-4xl">
          {dict.about.title}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-mist-soft">
          {dict.about.body}
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {dict.about.pillars.map((pillar, i) => (
            <article
              key={pillar.title}
              className="spotlight-border rounded-2xl border border-white/10 bg-ink-soft/50 p-5"
            >
              <IconBadge className="mb-3">{icons[i]}</IconBadge>
              <h3 className="font-display text-base font-semibold text-white">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist-soft">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8">
          <CtaButton onClick={onCta} size="lg">
            {dict.about.cta}
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
