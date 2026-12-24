# Movendo landing page

Vercel-ready Astro source for the pre-launch Movendo field list. The production build is fully static and contains no analytics, private keys, database, preorder flow or deployment configuration that changes DNS.

## Run locally

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

Vercel detects Astro automatically. The included `vercel.json` builds with `npm run build` and serves `dist/`.

## MailerLite

Both signup links open the live MailerLite form, even in local previews. The form handles reCAPTCHA and double opt-in.

## Replaceable assets

- `src/components/ConceptScreen.astro` holds five labelled image placeholders.
- `src/assets/navigation-device.png` is the finished navigation-device render exported read-only from the supplied Figma field guide.
- `public/assets/figma/movendo-lockup*-transparent.png` are approved logo exports with the Figma preview background removed for web use.
- Stock photography is local to the build. Credits and license records are in [`docs/PHOTO_CREDITS.md`](docs/PHOTO_CREDITS.md).

## Browser checks

After building, set CHROME_PATH to your Chromium executable and run `node tests/qa.mjs` and `node tests/layout-check.mjs`. The checks use local build files and do not submit the form.
