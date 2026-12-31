# Fredsazy

A Next.js editorial site backed by Sanity CMS.

## Run locally

Install dependencies with `npm install`, then start the development server with `npm run dev`. Open `http://localhost:3000`. The app expects the Sanity project and dataset environment variables configured in `.env.local`.

## Publish and configure content

Open `/studio` and create or edit posts and authors. Use the fixed **Site settings** document to manage the homepage headline and introduction, About and Contact copy, publication name, footer/newsletter text, social links, and advertising settings. The homepage video list, sponsored link list, and additional AdSense slots are repeatable Sanity arrays; add as many entries as needed and choose where each promotion or slot appears.

Posts support SEO title and description overrides, a per-post noindex switch, tags, image alt text/caption, and multiple YouTube video embeds. YouTube autoplay is enabled per video in Sanity; playback is requested muted to comply with common browser autoplay policies. Browsers and user settings may still prevent autoplay.

To enable AdSense, set **Enable ads**, the approved publisher ID, and the ad-slot IDs in Site settings. Use **Additional AdSense ad slots** to configure multiple placements. Ads are only rendered when the relevant slot IDs are configured. **Sponsored and promotional links** are separate, explicitly labeled external links and support homepage, article, or footer placement. The site does not delete football/sports posts from Sanity; public listings, direct article routes, RSS, and the sitemap omit posts in football/sports categories.

## SEO routes

- `/robots.txt` allows crawling of public pages and blocks API/Studio routes.
- `/sitemap.xml` includes public, indexable article and author URLs.
- `/feed.xml` provides the latest indexable articles.
- Public pages set route-specific canonicals; account pages are noindex.
- The site is installable as a PWA with a web manifest, app icon, and production service worker. Only static assets and the offline fallback are cached; article HTML, account pages, API routes, and Studio data remain network-only/private.

Production validation: run `npm run build`.
