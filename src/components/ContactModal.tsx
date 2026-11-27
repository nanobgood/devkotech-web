"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { ContactForm } from "./ContactForm";

type Props = {
  open: boolean;
  onClose: () => void;
  dict: Dictionary;
  locale: Locale;
};

export function ContactModal({ open, onClose, dict, locale }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/70 p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-ink-soft p-6 shadow-glow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1 text-mist hover:text-white"
          aria-label={dict.contact.close}
        >
          <X size={20} />
        </button>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-bright">
          {dict.contact.kicker}
        </p>
        <h2
          id="contact-title"
          className="mt-2 font-display text-2xl font-semibold text-white"
        >
          {dict.contact.title}
        </h2>
        <p className="mt-2 text-sm text-mist-soft">{dict.contact.subtitle}</p>
        <div className="relative mt-6">
          <ContactForm dict={dict} locale={locale} />
        </div>
      </div>
    </div>
  );
}
