"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { CtaButton } from "./CtaButton";

type Props = {
  locale: Locale;
  dict: Dictionary;
  onOpenContact: () => void;
};

export function Navbar({ locale, dict, onOpenContact }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#inicio", label: dict.nav.home },
    { href: `#${dict.services.id}`, label: dict.nav.services },
    { href: `#${dict.erp.id}`, label: dict.nav.erp },
    { href: `#${dict.cases.id}`, label: dict.nav.cases },
    { href: `#${dict.about.id}`, label: dict.nav.about },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? "glass border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          className="shrink-0 font-display text-lg font-bold tracking-tight text-white sm:text-xl"
        >
          DevKo<span className="text-electric-bright">Tech</span>
        </a>

        <nav
          className="hidden items-center gap-5 xl:gap-6 lg:flex"
          aria-label={locale === "es" ? "Principal" : "Primary"}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap text-sm text-mist-soft transition hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="flex items-center rounded-lg border border-white/10 bg-ink-soft/60 p-0.5 text-xs font-semibold"
            role="group"
            aria-label={dict.nav.langLabel}
          >
            <Link
              href="/es"
              lang="es"
              hrefLang="es"
              aria-current={locale === "es" ? "page" : undefined}
              className={`rounded-md px-2.5 py-1 ${
                locale === "es"
                  ? "bg-electric/20 text-white"
                  : "text-mist hover:text-white"
              }`}
            >
              ES
            </Link>
            <Link
              href="/en"
              lang="en"
              hrefLang="en"
              aria-current={locale === "en" ? "page" : undefined}
              className={`rounded-md px-2.5 py-1 ${
                locale === "en"
                  ? "bg-electric/20 text-white"
                  : "text-mist hover:text-white"
              }`}
            >
              EN
            </Link>
          </div>

          <CtaButton
            onClick={onOpenContact}
            size="sm"
            className="hidden !px-3.5 sm:inline-flex"
          >
            {dict.nav.cta}
          </CtaButton>

          <button
            type="button"
            className="inline-flex rounded-lg border border-white/10 p-2 text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-white/5 px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-mist-soft"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <CtaButton
              onClick={() => {
                setOpen(false);
                onOpenContact();
              }}
              className="mt-2 w-full"
            >
              {dict.nav.cta}
            </CtaButton>
            <a
              href={`#${dict.contact.id}`}
              className="text-center text-sm font-medium text-electric-bright"
              onClick={() => setOpen(false)}
            >
              {dict.erp.secondaryCta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
