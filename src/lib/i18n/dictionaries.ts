import type { Locale } from "./config";

export type Dictionary = {
  meta: { title: string; description: string; ogLocale: string };
  nav: {
    home: string;
    services: string;
    erp: string;
    cases: string;
    about: string;
    cta: string;
    langLabel: string;
  };
  hero: {
    brand: string;
    eyebrow: string;
    headline: string;
    sub: string;
    primaryCta: string;
    secondaryCta: string;
    diagram: {
      custom: string;
      seo: string;
      erp: string;
      odoo: string;
      netsuite: string;
      ops: string;
    };
  };
  tech: { title: string };
  credentials: {
    kicker: string;
    headline: string;
    certified: string;
    erp: string;
    dev: string;
    seo: string;
  };
  services: {
    id: string;
    kicker: string;
    title: string;
    subtitle: string;
    cta: string;
    filters: {
      all: string;
      erp: string;
      custom: string;
      web: string;
      ops: string;
    };
    items: Array<{
      id: string;
      filter: string;
      title: string;
      lead: string;
      points: string[];
      span: string;
    }>;
  };
  erp: {
    id: string;
    kicker: string;
    title: string;
    subtitle: string;
    netsuite: { title: string; body: string };
    odoo: { title: string; body: string };
    cta: string;
    secondaryCta: string;
  };
  methodology: {
    id: string;
    kicker: string;
    title: string;
    subtitle: string;
    steps: Array<{ title: string; body: string }>;
  };
  cases: {
    id: string;
    kicker: string;
    title: string;
    subtitle: string;
    items: Array<{ metric: string; label: string; detail: string }>;
  };
  about: {
    id: string;
    kicker: string;
    title: string;
    body: string;
    pillars: Array<{ title: string; body: string }>;
    cta: string;
  };
  contact: {
    id: string;
    kicker: string;
    title: string;
    subtitle: string;
    banner: string;
    name: string;
    email: string;
    company: string;
    need: string;
    needs: Array<{ value: string; label: string }>;
    message: string;
    submit: string;
    success: string;
    error: string;
    close: string;
    whatsapp: string;
  };
  footer: { rights: string; tagline: string };
};

const es: Dictionary = {
  meta: {
    title:
      "DevKoTech | Ingeniería de Software, ERP e Integración NetSuite & Odoo",
    description:
      "Consultora de ingeniería de software: desarrollo a medida, SEO de alto rendimiento e implementaciones expertas de Oracle NetSuite y Odoo.",
    ogLocale: "es_ES",
  },
  nav: {
    home: "Inicio",
    services: "Servicios",
    erp: "Soluciones ERP",
    cases: "Casos de Éxito",
    about: "Nosotros",
    cta: "Agendar Diagnóstico",
    langLabel: "Idioma",
  },
  hero: {
    brand: "DevKoTech",
    eyebrow: "Ingeniería · ERP · SEO",
    headline:
      "Ingeniería de Software, Integración ERP y Posicionamiento Digital que escalan tu operación.",
    sub: "Equipo de profesionales certificados y con experiencia en Oracle NetSuite, Odoo, desarrollo a medida y SEO. Conectamos tu negocio con soluciones que rinden en operación y en Google.",
    primaryCta: "Agendar Diagnóstico Gratuito",
    secondaryCta: "Explorar Soluciones ERP",
    diagram: {
      custom: "Custom Dev",
      seo: "SEO",
      erp: "ERP Data",
      odoo: "Odoo",
      netsuite: "NetSuite",
      ops: "Operación",
    },
  },
  tech: {
    title: "Ecosistema tecnológico",
  },
  credentials: {
    kicker: "Credenciales",
    headline: "Profesionales certificados y con experiencia comprobada",
    certified: "Equipo certificado",
    erp: "Experiencia ERP NetSuite & Odoo",
    dev: "Desarrollo de software a medida",
    seo: "SEO y plataformas de alto rendimiento",
  },
  services: {
    id: "servicios",
    kicker: "Servicios",
    title: "Arquitectura modular para cada etapa de tu operación",
    subtitle:
      "Filtra por pilar y descubre cómo combinamos ERP, software a medida, web de alto rendimiento y continuidad operativa — con especialistas certificados en cada área.",
    cta: "Agendar Diagnóstico Gratuito",
    filters: {
      all: "Todos",
      erp: "ERP",
      custom: "Software",
      web: "Web & SEO",
      ops: "Ops & AI",
    },
    items: [
      {
        id: "erp",
        filter: "erp",
        title: "ERP Implementation & Integration",
        lead: "Pilar B2B: NetSuite y Odoo listos para finanzas, operaciones y e-commerce.",
        points: [
          "Oracle NetSuite: implementación, flujos, REST/SuiteTalk, finanzas y ops",
          "Odoo Community & Enterprise: módulos, migración, pagos y facturación electrónica / SII",
        ],
        span: "lg:col-span-2",
      },
      {
        id: "custom",
        filter: "custom",
        title: "Custom Software & Apps",
        lead: "Backends robustos, APIs escalables y sistemas internos que acompañan tu crecimiento.",
        points: [
          "Dashboards operativos y automatización",
          "Apps móviles iOS / Android",
        ],
        span: "",
      },
      {
        id: "web",
        filter: "web",
        title: "High-conversion Web & SEO",
        lead: "Next.js/SSR, Core Web Vitals 95+ y SEO semántico orientado a Google B2B.",
        points: [
          "Landing y sitios de conversión",
          "Arquitectura lista para ranking orgánico",
        ],
        span: "",
      },
      {
        id: "ops",
        filter: "ops",
        title: "Ops continuity, Cloud & Applied AI",
        lead: "Infra gestionada, DevOps, GenAI sobre datos ERP y Fractional CTO.",
        points: [
          "Continuidad y observabilidad",
          "IA aplicada a procesos de negocio",
        ],
        span: "lg:col-span-2",
      },
    ],
  },
  erp: {
    id: "erp",
    kicker: "Soluciones ERP",
    title: "NetSuite y Odoo, integrados a tu operación real",
    subtitle:
      "Diseñamos flujos, migraciones e integraciones que unen comercio, finanzas y datos sin fricción.",
    netsuite: {
      title: "Oracle NetSuite",
      body: "Implementación end-to-end, SuiteTalk/REST, automatización financiera y sincronización con e-commerce y warehousing.",
    },
    odoo: {
      title: "Odoo Community & Enterprise",
      body: "Módulos a medida, migración de datos, pagos, e-commerce y cumplimiento local (e-invoicing / SII).",
    },
    cta: "Agendar Diagnóstico ERP",
    secondaryCta: "Ir a contacto",
  },
  methodology: {
    id: "metodologia",
    kicker: "Metodología",
    title: "De diagnóstico a soporte, en cuatro pasos",
    subtitle:
      "Un proceso interactivo que alinea negocio, arquitectura e integración ERP, liderado por profesionales con experiencia certificada.",
    steps: [
      {
        title: "Diagnóstico",
        body: "Mapeamos procesos, dolores y oportunidades de integración.",
      },
      {
        title: "Arquitectura y Diseño",
        body: "Definimos stack, flujos de datos y UX orientada a conversión.",
      },
      {
        title: "Desarrollo e Integración ERP",
        body: "Construimos, integramos NetSuite/Odoo y validamos con datos reales.",
      },
      {
        title: "Despliegue, SEO y Soporte",
        body: "Salida a producción, posicionamiento y continuidad operativa.",
      },
    ],
  },
  cases: {
    id: "casos",
    kicker: "Casos de Éxito",
    title: "Impacto medible en operación y adquisición",
    subtitle:
      "Métricas ilustrativas basadas en patrones de proyectos ERP + web B2B.",
    items: [
      {
        metric: "−45%",
        label: "tiempo de cierre",
        detail: "NetSuite ↔ Ecommerce sincronizado",
      },
      {
        metric: "+220%",
        label: "tráfico orgánico B2B",
        detail: "en 6 meses con SEO semántico",
      },
      {
        metric: "95+",
        label: "Core Web Vitals",
        detail: "sitios Next.js de alto rendimiento",
      },
      {
        metric: "1 stack",
        label: "datos unificados",
        detail: "Odoo + apps internas + dashboards",
      },
    ],
  },
  about: {
    id: "nosotros",
    kicker: "Nosotros",
    title: "Boutique de ingeniería con profesionales certificados",
    body: "DevKoTech está compuesto por profesionales certificados y con experiencia en ERP (Oracle NetSuite y Odoo), desarrollo de software y SEO. Consultoría cercana con ejecución técnica profunda: plataformas que rankean y ERPs que sostienen la operación día a día.",
    pillars: [
      {
        title: "ERP NetSuite & Odoo",
        body: "Implementadores y consultores con trayectoria en integraciones, finanzas y operaciones.",
      },
      {
        title: "Desarrollo",
        body: "Ingenieros de software con experiencia en backends, APIs, apps y sistemas internos.",
      },
      {
        title: "SEO & Web",
        body: "Especialistas en rendimiento, SEO semántico B2B y sitios de alta conversión.",
      },
    ],
    cta: "Agendar Diagnóstico Gratuito",
  },
  contact: {
    id: "contacto",
    kicker: "Contacto",
    title: "Agendemos tu diagnóstico",
    subtitle:
      "Cuéntanos qué necesitas. Un especialista certificado te responde con un plan claro, sin compromiso.",
    banner: "Listo para agendar tu diagnóstico gratuito",
    name: "Nombre",
    email: "Email",
    company: "Empresa",
    need: "¿Qué necesitas?",
    needs: [
      { value: "odoo", label: "Odoo" },
      { value: "netsuite", label: "NetSuite" },
      { value: "custom", label: "Software o app a medida" },
      { value: "webseo", label: "Web + SEO" },
      { value: "other", label: "Otro" },
    ],
    message: "Mensaje",
    submit: "Enviar y agendar diagnóstico",
    success: "Recibido. Te contactaremos a la brevedad.",
    error: "No pudimos enviar el formulario. Intenta de nuevo.",
    close: "Cerrar",
    whatsapp: "WhatsApp Business",
  },
  footer: {
    rights: "Todos los derechos reservados.",
    tagline: "Ingeniería de software · ERP · SEO",
  },
};

const en: Dictionary = {
  meta: {
    title:
      "DevKoTech | Software Engineering, ERP & NetSuite / Odoo Integration",
    description:
      "Software engineering consultancy: custom development, high-performance SEO, and expert Oracle NetSuite and Odoo implementations.",
    ogLocale: "en_US",
  },
  nav: {
    home: "Home",
    services: "Services",
    erp: "ERP Solutions",
    cases: "Success Stories",
    about: "About",
    cta: "Book a Diagnosis",
    langLabel: "Language",
  },
  hero: {
    brand: "DevKoTech",
    eyebrow: "Engineering · ERP · SEO",
    headline:
      "Software Engineering, ERP Integration, and Digital Positioning that scale your operations.",
    sub: "A team of certified professionals experienced in Oracle NetSuite, Odoo, custom development, and SEO. We connect your business with solutions that perform in operations and on Google.",
    primaryCta: "Book a Free Diagnosis",
    secondaryCta: "Explore ERP Solutions",
    diagram: {
      custom: "Custom Dev",
      seo: "SEO",
      erp: "ERP Data",
      odoo: "Odoo",
      netsuite: "NetSuite",
      ops: "Operations",
    },
  },
  tech: {
    title: "Technology ecosystem",
  },
  credentials: {
    kicker: "Credentials",
    headline: "Certified professionals with proven experience",
    certified: "Certified team",
    erp: "ERP experience — NetSuite & Odoo",
    dev: "Custom software development",
    seo: "SEO & high-performance platforms",
  },
  services: {
    id: "servicios",
    kicker: "Services",
    title: "Modular architecture for every stage of your operation",
    subtitle:
      "Filter by pillar and see how we combine ERP, custom software, high-performance web, and operational continuity — with certified specialists in each area.",
    cta: "Book a Free Diagnosis",
    filters: {
      all: "All",
      erp: "ERP",
      custom: "Software",
      web: "Web & SEO",
      ops: "Ops & AI",
    },
    items: [
      {
        id: "erp",
        filter: "erp",
        title: "ERP Implementation & Integration",
        lead: "B2B lead: NetSuite and Odoo ready for finance, ops, and e-commerce.",
        points: [
          "Oracle NetSuite: implementation, flows, REST/SuiteTalk, finance & ops",
          "Odoo Community & Enterprise: modules, migration, payments & e-invoicing / SII",
        ],
        span: "lg:col-span-2",
      },
      {
        id: "custom",
        filter: "custom",
        title: "Custom Software & Apps",
        lead: "Robust backends, scalable APIs, and internal systems that grow with you.",
        points: [
          "Ops dashboards and automation",
          "iOS / Android mobile apps",
        ],
        span: "",
      },
      {
        id: "web",
        filter: "web",
        title: "High-conversion Web & SEO",
        lead: "Next.js/SSR, Core Web Vitals 95+, and semantic SEO for B2B Google ranking.",
        points: [
          "Conversion-focused sites and landings",
          "Architecture ready for organic growth",
        ],
        span: "",
      },
      {
        id: "ops",
        filter: "ops",
        title: "Ops continuity, Cloud & Applied AI",
        lead: "Managed infra, DevOps, GenAI on ERP data, and Fractional CTO.",
        points: [
          "Continuity and observability",
          "AI applied to business processes",
        ],
        span: "lg:col-span-2",
      },
    ],
  },
  erp: {
    id: "erp",
    kicker: "ERP Solutions",
    title: "NetSuite and Odoo, wired into real operations",
    subtitle:
      "We design flows, migrations, and integrations that unite commerce, finance, and data without friction.",
    netsuite: {
      title: "Oracle NetSuite",
      body: "End-to-end implementation, SuiteTalk/REST, finance automation, and sync with e-commerce and warehousing.",
    },
    odoo: {
      title: "Odoo Community & Enterprise",
      body: "Custom modules, data migration, payments, e-commerce, and local compliance (e-invoicing / SII).",
    },
    cta: "Book an ERP Diagnosis",
    secondaryCta: "Go to contact",
  },
  methodology: {
    id: "metodologia",
    kicker: "Methodology",
    title: "From diagnosis to support, in four steps",
    subtitle:
      "An interactive process that aligns business, architecture, and ERP integration, led by professionals with certified experience.",
    steps: [
      {
        title: "Diagnosis",
        body: "We map processes, pain points, and integration opportunities.",
      },
      {
        title: "Architecture & Design",
        body: "We define stack, data flows, and conversion-oriented UX.",
      },
      {
        title: "Development & ERP Integration",
        body: "We build, integrate NetSuite/Odoo, and validate with real data.",
      },
      {
        title: "Deploy, SEO & Support",
        body: "Go-live, positioning, and operational continuity.",
      },
    ],
  },
  cases: {
    id: "casos",
    kicker: "Success Stories",
    title: "Measurable impact on ops and acquisition",
    subtitle:
      "Illustrative metrics based on ERP + B2B web project patterns.",
    items: [
      {
        metric: "−45%",
        label: "close time",
        detail: "NetSuite ↔ Ecommerce synced",
      },
      {
        metric: "+220%",
        label: "B2B organic traffic",
        detail: "in 6 months with semantic SEO",
      },
      {
        metric: "95+",
        label: "Core Web Vitals",
        detail: "high-performance Next.js sites",
      },
      {
        metric: "1 stack",
        label: "unified data",
        detail: "Odoo + internal apps + dashboards",
      },
    ],
  },
  about: {
    id: "nosotros",
    kicker: "About",
    title: "An engineering boutique of certified professionals",
    body: "DevKoTech is built by certified professionals experienced in ERP (Oracle NetSuite and Odoo), software development, and SEO. Close consultancy with deep technical delivery: ranking platforms and ERPs that sustain day-to-day operations.",
    pillars: [
      {
        title: "ERP NetSuite & Odoo",
        body: "Implementers and consultants with a track record in integrations, finance, and operations.",
      },
      {
        title: "Development",
        body: "Software engineers experienced in backends, APIs, apps, and internal systems.",
      },
      {
        title: "SEO & Web",
        body: "Specialists in performance, B2B semantic SEO, and high-conversion sites.",
      },
    ],
    cta: "Book a Free Diagnosis",
  },
  contact: {
    id: "contacto",
    kicker: "Contact",
    title: "Let's schedule your diagnosis",
    subtitle:
      "Tell us what you need. A certified specialist will reply with a clear plan, no commitment.",
    banner: "Ready to book your free diagnosis",
    name: "Name",
    email: "Email",
    company: "Company",
    need: "What do you need?",
    needs: [
      { value: "odoo", label: "Odoo" },
      { value: "netsuite", label: "NetSuite" },
      { value: "custom", label: "Custom software or app" },
      { value: "webseo", label: "Web + SEO" },
      { value: "other", label: "Other" },
    ],
    message: "Message",
    submit: "Send and book diagnosis",
    success: "Received. We'll contact you shortly.",
    error: "We couldn't submit the form. Please try again.",
    close: "Close",
    whatsapp: "WhatsApp Business",
  },
  footer: {
    rights: "All rights reserved.",
    tagline: "Software engineering · ERP · SEO",
  },
};

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
