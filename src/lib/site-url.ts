// The site's public address, used for canonical links, the sitemap and
// share previews. Set NEXT_PUBLIC_SITE_URL to the live domain
// (e.g. https://example.org). Without it we use Vercel's production URL,
// or localhost in dev.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercel ? `https://${vercel}` : "http://localhost:3000")
).replace(/\/$/, "");
