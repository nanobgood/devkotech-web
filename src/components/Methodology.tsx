"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export function Methodology({ dict }: { dict: Dictionary }) {
  const [active, setActive] = useState(0);

  return (
    <section id={dict.methodology.id} className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-bright">
          {dict.methodology.kicker}
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
          {dict.methodology.title}
        </h2>
        <p className="mt-3 max-w-2xl text-mist-soft">
          {dict.methodology.subtitle}
        </p>

        <ol className="relative mt-12 grid gap-4 md:grid-cols-4">
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-electric/0 via-electric/50 to-electric/0 md:block"
          />
          {dict.methodology.steps.map((step, i) => {
            const isActive = active === i;
            return (
              <li key={step.title}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`relative w-full rounded-2xl border p-5 text-left transition ${
                    isActive
                      ? "border-electric/40 bg-electric/10 shadow-glow"
                      : "border-white/10 bg-ink-soft/40 hover:border-white/20"
                  }`}
                >
                  <span
                    className={`mb-3 flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                      isActive
                        ? "bg-electric text-white"
                        : "bg-white/10 text-mist-soft"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <h3 className="font-display text-base font-semibold text-white">
                    {step.title}
                  </h3>
                  <motion.p
                    className="mt-2 text-sm text-mist-soft"
                    initial={false}
                    animate={{ opacity: isActive ? 1 : 0.7 }}
                  >
                    {step.body}
                  </motion.p>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
