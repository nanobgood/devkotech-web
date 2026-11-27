import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://devkotech.com";

export function JsonLd({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "DevKoTech",
        url: siteUrl,
        email: "contacto@devkotech.com",
        sameAs: ["https://www.linkedin.com/company/devkotech"],
        knowsLanguage: ["es", "en"],
        description: dict.meta.description,
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#service`,
        name: "DevKoTech",
        url: locale === "en" ? `${siteUrl}/en` : siteUrl,
        provider: { "@id": `${siteUrl}/#organization` },
        areaServed: "Worldwide",
        serviceType: [
          "Software consulting",
          "ERP integration",
          "Oracle NetSuite implementation",
          "Odoo implementation",
          "SEO and web development",
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: "DevKoTech ERP Integration Services",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
        },
        description:
          "Expert Oracle NetSuite and Odoo implementation, custom software, and high-performance SEO platforms.",
      },
      {
        "@type": "Service",
        name: "ITService — ERP Consulting",
        serviceType: "ITService",
        provider: { "@id": `${siteUrl}/#organization` },
        description:
          "NetSuite and Odoo ERP consulting, integration, and custom software engineering.",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
