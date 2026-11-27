import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  need: z.enum(["odoo", "netsuite", "custom", "webseo", "other"]),
  message: z.string().trim().min(10).max(2000),
  locale: z.enum(["es", "en"]).default("es"),
  /** Honeypot — must stay empty */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactPayload = z.infer<typeof contactSchema>;
