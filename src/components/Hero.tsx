"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { HeroDiagram } from "./HeroDiagram";
import { MeshBackground } from "./MeshBackground";
import { CtaButton } from "./CtaButton";

type Props = {
  dict: Dictionary;
  onPrimary: () => void;
};

export function Hero({ dict, onPrimary }: Props) {
  const reduce = useReducedMotion();
  const enter = (delay = 0) =>
    reduce
      ? undefined
      : {
          initial: { opacity: 0.01, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay },
        };

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] overflow-hidden pt-24"
    >
      <MeshBackground />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-6 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:pb-20 lg:pt-10">
        <div className="relative z-10 max-w-xl">
          <motion.p
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            {...enter(0)}
          >
            {dict.hero.brand}
          </motion.p>
          <motion.p
            className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-electric-bright"
            {...enter(0.08)}
          >
            {dict.hero.eyebrow}
          </motion.p>
          <motion.h1
            className="mt-4 font-display text-balance text-2xl font-semibold leading-tight text-white sm:text-3xl lg:text-[2rem] lg:leading-snug"
            {...enter(0.12)}
          >
            {dict.hero.headline}
          </motion.h1>
          <motion.p
            className="mt-4 max-w-md text-pretty text-base font-medium leading-snug text-electric-bright/95 sm:text-lg"
            {...enter(0.2)}
          >
            {dict.hero.sub}
          </motion.p>
          <motion.div
            className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap"
            {...enter(0.28)}
          >
            <CtaButton onClick={onPrimary} size="lg" className="w-full sm:w-auto">
              {dict.hero.primaryCta}
            </CtaButton>
            <CtaButton
              href={`#${dict.erp.id}`}
              variant="secondary"
              size="lg"
              showIcon={false}
              className="w-full sm:w-auto"
            >
              {dict.hero.secondaryCta}
            </CtaButton>
          </motion.div>
        </div>

        <div className="relative z-10">
          <HeroDiagram labels={dict.hero.diagram} />
        </div>
      </div>
    </section>
  );
}
