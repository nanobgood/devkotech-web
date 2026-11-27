"use client";

import { FormEvent, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { CtaButton } from "./CtaButton";

type Props = {
  dict: Dictionary;
  locale: Locale;
  onSuccess?: () => void;
};

export function ContactForm({ dict, locale, onSuccess }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">(
    "idle",
  );

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          company: fd.get("company"),
          need: fd.get("need"),
          message: fd.get("message"),
          website: fd.get("website"),
          locale,
        }),
      });
      if (!res.ok) throw new Error("fail");
      setStatus("ok");
      form.reset();
      onSuccess?.();
    } catch {
      setStatus("err");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={dict.contact.name} name="name" required autoComplete="name" />
        <Field
          label={dict.contact.email}
          name="email"
          type="email"
          required
          autoComplete="email"
        />
      </div>
      <Field
        label={dict.contact.company}
        name="company"
        autoComplete="organization"
      />
      <label className="block text-sm">
        <span className="mb-1.5 block text-mist-soft">{dict.contact.need}</span>
        <select
          name="need"
          required
          className="w-full rounded-lg border border-white/10 bg-ink px-3 py-2.5 text-white outline-none focus:border-electric/50"
          defaultValue=""
        >
          <option value="" disabled>
            —
          </option>
          {dict.contact.needs.map((n) => (
            <option key={n.value} value={n.value}>
              {n.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block text-mist-soft">{dict.contact.message}</span>
        <textarea
          name="message"
          required
          minLength={10}
          rows={4}
          className="w-full rounded-lg border border-white/10 bg-ink px-3 py-2.5 text-white outline-none focus:border-electric/50"
        />
      </label>

      {/* Honeypot */}
      <div className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <CtaButton
        type="submit"
        className={`w-full sm:w-auto ${status === "loading" ? "pointer-events-none opacity-60" : ""}`}
      >
        {status === "loading" ? "…" : dict.contact.submit}
      </CtaButton>

      {status === "ok" && (
        <p className="text-sm text-emerald-400" role="status">
          {dict.contact.success}
        </p>
      )}
      {status === "err" && (
        <p className="text-sm text-red-400" role="alert">
          {dict.contact.error}
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="mb-1.5 block text-mist-soft">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-lg border border-white/10 bg-ink px-3 py-2.5 text-white outline-none focus:border-electric/50"
      />
    </label>
  );
}
