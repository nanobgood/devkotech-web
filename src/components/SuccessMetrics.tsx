"use client";

import { motion } from "framer-motion";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export function SuccessMetrics({ dict }: { dict: Dictionary }) {
  return (
    <section
      id={dict.cases.id}
      className="scroll-mt-24 border-y border-white/5 bg-ink-soft/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-bright">
          {dict.cases.kicker}
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
          {dict.cases.title}
        </h2>
        <p className="mt-3 max-w-2xl text-mist-soft">{dict.cases.subtitle}</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dict.cases.items.map((item, i) => (
            <motion.article
              key={item.label}
              className="spotlight-border rounded-2xl border border-white/10 bg-ink/60 p-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <p className="font-display text-3xl font-bold text-electric-bright">
                {item.metric}
              </p>
              <p className="mt-2 text-sm font-semibold text-white">{item.label}</p>
              <p className="mt-1 text-sm text-mist">{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
