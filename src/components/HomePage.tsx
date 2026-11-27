"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { CredentialsStrip } from "./CredentialsStrip";
import { TechStrip } from "./TechStrip";
import { ServicesBento } from "./ServicesBento";
import { ErpSpotlight } from "./ErpSpotlight";
import { Methodology } from "./Methodology";
import { SuccessMetrics } from "./SuccessMetrics";
import { About } from "./About";
import { ContactModal } from "./ContactModal";
import { ContactForm } from "./ContactForm";
import { WhatsAppButton } from "./WhatsAppButton";
import { Footer } from "./Footer";
import { CtaButton } from "./CtaButton";

export function HomePage({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);

  return (
    <>
      <Navbar locale={locale} dict={dict} onOpenContact={openContact} />
      <main>
        <Hero dict={dict} onPrimary={openContact} />
        <CredentialsStrip dict={dict} />
        <TechStrip dict={dict} />
        <ServicesBento dict={dict} onCta={openContact} />
        <ErpSpotlight dict={dict} onCta={openContact} />
        <Methodology dict={dict} />
        <SuccessMetrics dict={dict} />
        <About dict={dict} onCta={openContact} />
        <section
          id={dict.contact.id}
          className="scroll-mt-24 border-t border-white/5 bg-ink-soft/50 py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 rounded-2xl border border-electric/30 bg-gradient-to-r from-electric/15 via-ink/40 to-electric-deep/20 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-bright">
                  {dict.contact.kicker}
                </p>
                <p className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">
                  {dict.contact.banner}
                </p>
              </div>
              <CtaButton
                onClick={openContact}
                size="lg"
                className="mt-4 w-full shrink-0 sm:mt-0 sm:w-auto"
              >
                {dict.hero.primaryCta}
              </CtaButton>
            </div>
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-3xl font-semibold text-white">
                  {dict.contact.title}
                </h2>
                <p className="mt-3 text-mist-soft">{dict.contact.subtitle}</p>
              </div>
              <div className="relative rounded-2xl border border-white/10 bg-ink/60 p-6 ring-1 ring-electric/15">
                <ContactForm dict={dict} locale={locale} />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer dict={dict} />
      <WhatsAppButton label={dict.contact.whatsapp} />
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        dict={dict}
        locale={locale}
      />
    </>
  );
}
