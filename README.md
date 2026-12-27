# Logic Forward website

Astro starter for Logic Forward.

## Preview locally
1. Install Node.js LTS.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL.

## Build
Run `npm run build`. Output is in `dist/`.

## Cloudflare Pages
Connect this GitHub repository to Cloudflare Pages:
- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`

Update `site` in `astro.config.mjs` when the final Pages address or custom domain is known.

## Before public launch
- Add the exact approved Article 1 text; the current blog entry is a placeholder and must not be published as the full article.
- Replace the contact email placeholder with a verified address.
- Review the Privacy Policy against actual analytics, email, and form providers.
- Add product details and a tested USD checkout link only after validating the payment flow.
