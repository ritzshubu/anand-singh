# Anand Speech Therapy

A Next.js portfolio for Anand Vijay Singh, a speech therapist offering home visits in Patna and online sessions.

## Run locally

Requires Node.js 22.18 or later.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

Set `SITE_URL` to the real public origin (for example, `https://your-domain.com`) before running `npm run build`. This enables the canonical URL, absolute social metadata URLs, and the sitemap entry. Then run `npm start` or deploy with a Next.js hosting provider.

Edit the practice information in `lib/site.ts`, service listings in `lib/services.ts`, and contact details in `lib/contact.ts`. The form opens WhatsApp with a prefilled message to +91 90975 24674. The sender reviews and sends it in WhatsApp; there is no form backend or database.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
```
