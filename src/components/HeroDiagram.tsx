"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  Search,
  Network,
  Activity,
} from "lucide-react";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { ErpHubMark, NetSuiteMark, OdooMark } from "./icons/BrandMarks";

type Props = { labels: Dictionary["hero"]["diagram"] };

export function HeroDiagram({ labels }: Props) {
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg">
      {!reduce && (
        <>
          <motion.div
            className="absolute inset-6 rounded-full border border-electric/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-16 rounded-full border border-electric-deep/30 border-dashed"
            animate={{ rotate: -360 }}
            transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
          />
        </>
      )}
      {reduce && (
        <>
          <div className="absolute inset-6 rounded-full border border-electric/20" />
          <div className="absolute inset-16 rounded-full border border-electric-deep/30 border-dashed" />
        </>
      )}

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 400"
        aria-hidden
      >
        <defs>
          <linearGradient id="flow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        {[
          "M200 70 C 260 120, 300 160, 320 200",
          "M200 70 C 140 120, 100 160, 80 200",
          "M80 200 C 120 260, 160 300, 200 330",
          "M320 200 C 280 260, 240 300, 200 330",
        ].map((d) => (
          <path
            key={d}
            d={d}
            fill="none"
            stroke="url(#flow)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            opacity={0.85}
          />
        ))}
      </svg>

      <Node
        className="left-1/2 top-[6%] -translate-x-1/2"
        icon={<Code2 size={14} strokeWidth={2.2} />}
      >
        {labels.custom}
      </Node>
      <Node
        className="left-[4%] top-[40%]"
        icon={<Search size={14} strokeWidth={2.2} />}
      >
        {labels.seo}
      </Node>
      <Node
        className="right-[4%] top-[40%]"
        icon={<ErpHubMark size={16} />}
      >
        {labels.erp}
      </Node>
      <Node
        className="bottom-[16%] left-[12%]"
        icon={<OdooMark size={18} />}
        emphasize
      >
        {labels.odoo}
      </Node>
      <Node
        className="bottom-[16%] right-[12%]"
        icon={<NetSuiteMark size={18} />}
        emphasize
      >
        {labels.netsuite}
      </Node>
      <Node
        className="bottom-[1%] left-1/2 -translate-x-1/2"
        icon={<Activity size={14} strokeWidth={2.2} />}
        accent
      >
        {labels.ops}
      </Node>

      {/* Center hub cue */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-electric/30 bg-ink/70 shadow-glow backdrop-blur-md">
          <Network size={22} className="text-electric-bright" strokeWidth={1.75} />
        </div>
      </div>
    </div>
  );
}

function Node({
  children,
  className,
  accent,
  emphasize,
  icon,
}: {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
  emphasize?: boolean;
  icon?: React.ReactNode;
}) {
  return (
    <div className={`absolute ${className ?? ""}`}>
      <div
        className={`glass flex items-center gap-2 rounded-xl border px-2.5 py-2 text-center text-xs font-semibold tracking-wide shadow-glow sm:text-sm ${
          accent
            ? "border-electric/50 text-white"
            : emphasize
              ? "border-electric/35 text-white"
              : "border-white/10 text-mist-soft"
        }`}
      >
        {icon && (
          <span
            className={`inline-flex shrink-0 items-center justify-center rounded-lg ${
              emphasize || accent
                ? "bg-electric/15 text-electric-bright"
                : "bg-white/5 text-electric-bright/90"
            } p-1`}
          >
            {icon}
          </span>
        )}
        <span>{children}</span>
      </div>
    </div>
  );
}
