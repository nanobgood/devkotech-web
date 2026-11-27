"use client";

import { MessageCircle } from "lucide-react";

type Props = {
  label: string;
  number?: string;
};

export function WhatsAppButton({ label, number }: Props) {
  const phone = number || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "56900000000";
  const href = `https://wa.me/${phone}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-600/90 px-4 py-3 text-sm font-semibold text-white shadow-lg backdrop-blur transition hover:bg-emerald-500"
      aria-label={label}
    >
      <MessageCircle size={18} aria-hidden />
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
