"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Search, CloudCog } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import {
  ErpHubMark,
  IconBadge,
  NetSuiteMark,
  OdooMark,
} from "./icons/BrandMarks";
import { CtaButton } from "./CtaButton";

type Filter = "all" | "erp" | "custom" | "web" | "ops";

const HASH_TO_FILTER: Record<string, Filter> = {
  "servicio-custom": "custom",
  "servicio-web": "web",
  "servicio-ops": "ops",
  "servicio-erp": "erp",
};

export function ServicesBento({
  dict,
  onCta,
}: {
  dict: Dictionary;
  onCta: () => void;
}) {
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    const applyHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      const next = HASH_TO_FILTER[id];
      if (next) setFilter(next);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: dict.services.filters.all },
    { id: "erp", label: dict.services.filters.erp },
    { id: "custom", label: dict.services.filters.custom },
    { id: "web", label: dict.services.filters.web },
    { id: "ops", label: dict.services.filters.ops },
  ];

  const items = dict.services.items.filter(
    (item) => filter === "all" || item.filter === filter,
  );

  return (
    <section id={dict.services.id} className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-bright">
          {dict.services.kicker}
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
          {dict.services.title}
        </h2>
        <p className="mt-3 max-w-2xl text-mist-soft">{dict.services.subtitle}</p>

        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label={dict.services.kicker}
        >
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                filter === f.id
                  ? "bg-electric/20 text-white ring-1 ring-electric/40"
                  : "bg-white/5 text-mist hover:text-white"
              }`}
            >
              {f.id === "erp" && <ErpHubMark size={14} />}
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.article
                id={`servicio-${item.id}`}
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35 }}
                className={`spotlight-border glass scroll-mt-28 rounded-2xl border border-white/10 p-6 ${item.span}`}
              >
                <ServiceIcon id={item.id} />
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-soft">
                  {item.lead}
                </p>
                {item.id === "erp" && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-electric/20 bg-electric/5 px-2.5 py-1 text-xs font-semibold text-mist-soft">
                      <NetSuiteMark size={16} />
                      NetSuite
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-electric/20 bg-electric/5 px-2.5 py-1 text-xs font-semibold text-mist-soft">
                      <OdooMark size={16} />
                      Odoo
                    </span>
                  </div>
                )}
                <ul className="mt-4 space-y-2 text-sm text-mist">
                  {item.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-10 flex flex-col items-start gap-3 rounded-2xl border border-electric/25 bg-electric/5 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm text-mist-soft sm:text-base">
            {dict.credentials.headline}
          </p>
          <CtaButton onClick={onCta} className="w-full shrink-0 sm:w-auto">
            {dict.services.cta}
          </CtaButton>
        </div>
      </div>
    </section>
  );
}

function ServiceIcon({ id }: { id: string }) {
  if (id === "erp") {
    return (
      <IconBadge>
        <ErpHubMark size={26} />
      </IconBadge>
    );
  }
  if (id === "custom") {
    return (
      <IconBadge>
        <Code2 size={22} strokeWidth={1.85} />
      </IconBadge>
    );
  }
  if (id === "web") {
    return (
      <IconBadge>
        <Search size={22} strokeWidth={1.85} />
      </IconBadge>
    );
  }
  return (
    <IconBadge>
      <CloudCog size={22} strokeWidth={1.85} />
    </IconBadge>
  );
}
