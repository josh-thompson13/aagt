# AAGT Private Loans website

Marketing site for AAGT Private Loans, a Queensland-based private lender. Built with Next.js (App Router), TypeScript and Tailwind CSS, exported as a static site and hosted on GitHub Pages at https://aagtpvtloans.com.

## Requirements

- [Bun](https://bun.sh) (do not use npm)
- Node.js 20 or newer

## Getting started

```bash
bun install
bun run dev
```

Open http://localhost:3000.

## Scripts

| Script | Purpose |
| --- | --- |
| `bun run dev` | Development server with Turbopack |
| `bun run build` | Static export to `out/` |
| `bun run start` | Serve the exported site locally |
| `bun run lint` | Biome lint and format with fixes |
| `bun run lint:check` | Biome check without writing |
| `bun run check-types` | TypeScript type check |
| `bun run quality` | Lint and type check |
| `bun run storybook` | Component explorer |

## Where things live

- `src/utils/AppConfig.ts` is the single source of truth for contact details, rates, terms, fees and LVRs. Change figures there and every page updates.
- `src/data/loanProducts.ts` and `src/data/faqs.ts` hold product and FAQ content.
- `src/app/*` are the routes. Product pages share `src/components/marketing/ProductPage.tsx`.
- `public/images` holds pre-sized WebP images. Next.js image optimisation is off because the site is a static export, so resize images before adding them (around 1400px wide for content images, quality 75 to 80).
- `public/og-image.jpg` is the social sharing image used by every page.

## Forms

The site has no server. The contact and application forms post to Web3Forms, which relays them by email. The access key is public by design and lives in `AppConfig.web3formsKey`; override it with `NEXT_PUBLIC_WEB3FORMS_KEY` if needed.

## Deployment

Pushes to `main` run `.github/workflows/deploy-gh-pages.yml`, which builds the static export with `NEXT_PUBLIC_APP_URL=https://aagtpvtloans.com` and publishes `out/` to GitHub Pages. That variable drives the sitemap, robots file, canonical URLs and Open Graph image URLs, so keep it set in the workflow.

Do not delete the `CNAME` file in the repository root. GitHub Pages is set to publish from the `main` branch, and removing that file clears the custom domain and takes aagtpvtloans.com offline.

Copy `.env.example` to `.env.local` for local overrides.

## Compliance notes

AAGT Private Loans is not licensed by ASIC and lends only to corporate and trustee borrowers for business and investment purposes. Do not add statistics, testimonials or claims to the site that cannot be substantiated, and keep the legal disclaimer in the footer intact.
