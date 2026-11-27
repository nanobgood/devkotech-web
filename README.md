# DevKoTech Web

Corporate landing for DevKoTech — Next.js App Router, TypeScript, Tailwind, Framer Motion, Lucide, ES/EN i18n.

## Run locally

```bash
export PATH="$HOME/.local/node/bin:$PATH"   # if using the local Node toolchain
cd /home/nano/Documents/Devko/DevkoWebPage/devkotech-web
npm install
npm run dev -- -p 3000
```

Open http://127.0.0.1:3000/es

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm start` — serve production build

## Environment

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Email delivery via Resend (optional; leads still saved to `data/leads/`) |
| `CONTACT_FROM_EMAIL` / `CONTACT_TO_EMAIL` | Mailbox routing |
| `NEXT_PUBLIC_SITE_URL` | Canonical / sitemap base |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Floating WhatsApp CTA |

## Stack highlights

- Locale routes: `/es`, `/en` (+ middleware redirect from `/`)
- Components: Navbar, Hero (+ diagram), TechStrip, ServicesBento, ErpSpotlight, Methodology, SuccessMetrics, ContactForm/Modal, WhatsApp
- `/api/contact` — Zod validation, honeypot, rate limit, sanitize, secure headers via `next.config.ts`
