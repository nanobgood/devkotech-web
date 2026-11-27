"use client";

import { Award, BadgeCheck, Code2, Search } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { ErpHubMark, NetSuiteMark, OdooMark } from "./icons/BrandMarks";

export function CredentialsStrip({ dict }: { dict: Dictionary }) {
  const items = [
    {
      key: "certified",
      icon: <Award size={18} className="text-electric-bright" aria-hidden />,
      label: dict.credentials.certified,
    },
    {
      key: "erp",
      icon: (
        <span className="inline-flex items-center gap-1">
          <ErpHubMark size={16} />
          <NetSuiteMark size={16} />
          <OdooMark size={16} />
        </span>
      ),
      label: dict.credentials.erp,
    },
    {
      key: "dev",
      icon: <Code2 size={18} className="text-electric-bright" aria-hidden />,
      label: dict.credentials.dev,
    },
    {
      key: "seo",
      icon: <Search size={18} className="text-electric-bright" aria-hidden />,
      label: dict.credentials.seo,
    },
  ];

  return (
    <section
      aria-label={dict.credentials.kicker}
      className="relative z-10 -mt-4 border-y border-electric/15 bg-gradient-to-r from-electric/10 via-ink-soft/80 to-electric-deep/15 py-5"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-white">
          <BadgeCheck size={18} className="text-electric-bright" aria-hidden />
          {dict.credentials.headline}
        </p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {items.map((item) => (
            <li
              key={item.key}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-ink/50 px-3 py-2 text-xs font-medium text-mist-soft sm:text-sm"
            >
              <span className="shrink-0">{item.icon}</span>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
