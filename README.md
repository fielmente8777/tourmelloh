# Tourmelloh website (tourmelloh.com)

The source code of tourmelloh.com, built by [Digiocular](https://digiocular.com).

- **Framework:** Next.js 16 (App Router), React 19, strict TypeScript and plain CSS. The site has no database and no admin panel. All content lives in TypeScript files and every page is generated at build time.
- **Hosting:** Vercel, on Tourmelloh's own Vercel account (project `tourmelloh`).
- **Domain:** tourmelloh.com, with DNS at Namecheap pointing to Vercel.

## Run it on your computer

You need Node.js 22 or later.

```bash
npm install
npm run dev        # http://127.0.0.1:3108
```

Production build: `npm run build`, then `npm start`.

## Google tracking and verification

The root layout (`app/layout.tsx`) loads the Google tags for GA4 `G-02LPXMVZX9` and GTM `GTM-KLH7D3W6`, with one shared `dataLayer` initialization, following [Google's installation guide](https://developers.google.com/tag-platform/gtagjs). The security policy in `next.config.ts` allows Google Tag Manager and Analytics requests.

Search Console verification uses `EKuGJfYhAtaTjx7a_fxlbAmJYUUz_QheTj3w0iG0ZoQ` by default. The optional `GOOGLE_SITE_VERIFICATION` environment variable overrides this token.

After deployment, verify the site in Search Console and check both tags with [Tag Assistant](https://tagassistant.google.com/). When editing GTM, check whether it already sends events to this GA4 property to avoid counting page views twice.

## Where things are

| What | Where |
| --- | --- |
| Packages (journeys P01 to P21) | `content/catalog/journeys/*.ts` |
| Services and experiences | `content/catalog/services.ts`, `content/catalog/experiences.ts` |
| Blog (Journal) posts | `content/catalog/journal.ts`, `content/catalog/journal-winter-2026.ts` |
| Destination guides, FAQs, pages, reviews | `content/catalog/*.ts` |
| Menus | `content/catalog/nav.ts` |
| Data types (what every record must contain) | `content/catalog/types.ts` |
| Pages and layout | `app/` |
| Components | `components/` |
| Styles | `app/*.css` |
| Photos | `public/images/library/`, listed in `content/catalog/media-plan.ts` |
| Logo and brand files | `public/brand/` |

A package can give each comfort level (Standard, Premium, Luxury) its own length and day plan with `tierPlans`; see `content/catalog/journeys/p21.ts`.

## Photos

Every photograph is licensed for this use. Its photographer, source and licence are recorded in `research/photo-library.json`, and credits are shown on `/photo-credits` where the licence asks for one. To add a photo:

1. Add a key to `content/catalog/media-plan.ts`.
2. Run one of these:
   - `python scripts/photos/replace.py "key=pexelsId|Photographer|page-slug|alt text"` for a Pexels photo.
   - `python scripts/photos/commons.py "key=File:Name.jpg|alt text"` for a Wikimedia Commons photo.

Both write the image, its share card and `content/catalog/media.ts`.

## Before publishing a change

```bash
npm run validate     # checks every package, service and article against the content rules
npm run typecheck
npm run build
```

The content rules include no prices on the site, SEO title and description lengths, and 3 to 5 tier highlights per package.

## Publishing

The Vercel project is not connected to Git, so pushing to GitHub does not update the live site. From this folder, logged in to Tourmelloh's Vercel account:

```bash
npx vercel deploy --prod
```

## Fonts and licences

Newsreader (`public/fonts`) and Instrument Sans (the `@fontsource-variable/instrument-sans` package) are both under the SIL Open Font License. Photo licences are listed above.
