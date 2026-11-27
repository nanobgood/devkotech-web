"use client";

import { motion } from "framer-motion";
import { ArrowLeftRight, Layers3, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import {
  ErpHubMark,
  IconBadge,
  NetSuiteMark,
  OdooMark,
} from "./icons/BrandMarks";
import { CtaButton } from "./CtaButton";

type Props = {
  dict: Dictionary;
  onCta: () => void;
};

export function ErpSpotlight({ dict, onCta }: Props) {
  return (
    <section
      id={dict.erp.id}
      className="scroll-mt-24 border-y border-white/5 bg-ink-soft/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <IconBadge>
            <ErpHubMark size={22} />
          </IconBadge>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-bright">
            {dict.erp.kicker}
          </p>
        </div>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold text-white sm:text-4xl">
          {dict.erp.title}
        </h2>
        <p className="mt-3 max-w-2xl text-mist-soft">{dict.erp.subtitle}</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <motion.article
            id="erp-netsuite"
            className="spotlight-border glass relative scroll-mt-28 overflow-hidden rounded-2xl border border-white/10 p-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-electric/10 blur-2xl" />
            <div className="mb-5 flex items-start justify-between gap-4">
              <IconBadge className="!p-3">
                <NetSuiteMark size={32} />
              </IconBadge>
              <span className="rounded-md border border-electric/20 bg-electric/5 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-electric-bright">
                Oracle
              </span>
            </div>
            <h3 className="font-display text-xl font-semibold text-white">
              {dict.erp.netsuite.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mist-soft">
              {dict.erp.netsuite.body}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs text-mist">
              <span className="inline-flex items-center gap-1.5">
                <Layers3 size={14} className="text-electric-bright" /> SuiteTalk / REST
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ArrowLeftRight size={14} className="text-electric-bright" /> Finance ↔ Ops
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-electric-bright" /> Enterprise
              </span>
            </div>
          </motion.article>

          <motion.article
            id="erp-odoo"
            className="spotlight-border glass relative scroll-mt-28 overflow-hidden rounded-2xl border border-white/10 p-7"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-electric-deep/15 blur-2xl" />
            <div className="mb-5 flex items-start justify-between gap-4">
              <IconBadge className="!p-3">
                <OdooMark size={32} />
              </IconBadge>
              <span className="rounded-md border border-electric/20 bg-electric/5 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-electric-bright">
                Open Source+
              </span>
            </div>
            <h3 className="font-display text-xl font-semibold text-white">
              {dict.erp.odoo.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mist-soft">
              {dict.erp.odoo.body}
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs text-mist">
              <span className="inline-flex items-center gap-1.5">
                <Layers3 size={14} className="text-electric-bright" /> Custom modules
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ArrowLeftRight size={14} className="text-electric-bright" /> Migration
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-electric-bright" /> SII / e-invoice
              </span>
            </div>
          </motion.article>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <CtaButton onClick={onCta} size="lg">
            {dict.erp.cta}
          </CtaButton>
          <CtaButton
            href={`#${dict.contact.id}`}
            variant="secondary"
            size="lg"
            showIcon={false}
          >
            {dict.erp.secondaryCta}
          </CtaButton>
        </div>
      </div>
    </section>
  );
}
