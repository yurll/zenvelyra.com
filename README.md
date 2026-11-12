# zenvelyra.com

Source for the public Zenvelyra website and the Fly Ready product pages:

- `/` – Zenvelyra homepage
- `/fly-ready/` – Fly Ready product page
- `/fly-ready/privacy/` – Fly Ready privacy policy
- `/fly-ready/support/` – Fly Ready support

Production URL: <https://zenvelyra.com>

The site is a static [Astro](https://astro.build) build with TypeScript and plain CSS. It ships no client-side JavaScript, analytics, or third-party fonts.

## Requirements

- Node.js `>=22.23.4` (the version Astro 7 requires)
- npm

## Local development

```bash
npm install
npm run dev       # dev server at http://localhost:4321
```

Shared values (product name, store URLs, support emails) live in `src/data/site.ts`. Design tokens live at the top of `src/styles/global.css`.

## Validation

```bash
npm run format:check   # Prettier
npm run check          # Astro + TypeScript diagnostics
npm run build          # production build
```

Use `npm run format` to apply formatting.

## Production build

```bash
npm run build     # outputs to dist/
npm run preview   # serves dist/ locally
```

`dist/` is generated output and must not be committed.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site with the official Astro GitHub Action and publishes it to GitHub Pages. The workflow can also be started manually from the Actions tab. No secrets are required.

GitHub Pages settings (source: GitHub Actions), the custom domain, HTTPS enforcement, and DNS records are configured manually and are not managed by this repository or by code tooling.
