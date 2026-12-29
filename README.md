# Pactive

Habit challenges funded by brands. Users check in daily with GPS or photo proof and earn rewards for showing up. Brands pay only for verified completions.

Live at https://pactive.in

Next.js (App Router), TypeScript, plain CSS. No UI library and no animation library.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

## Where things are

- `lib/site.ts`: pacts, steps, FAQs, nav, contact addresses. Most copy changes happen here.
- `app/`: one folder per page. `app/globals.css` holds the whole design.
- `components/`: header, footer, the running track, the hold-to-check-in demo, the form.
- `images/`: photos from Pexels.

## Deploy to Vercel

    npx vercel --prod

Or connect this repository to the Vercel project, and every push to `main` deploys.

## Early access form

Set `EARLY_ACCESS_WEBHOOK_URL` in Vercel (Project, Settings, Environment Variables) to a Zapier,
Make, n8n or custom address, then redeploy. Each sign-up arrives as JSON: `email`, `pact`, `city`, `at`.
Until it is set, the form opens the visitor's mail app addressed to hello@pactive.in.
