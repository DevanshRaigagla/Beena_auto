# Beena Auto live SEO, AEO and GEO audit follow-up

**Checked:** 26 December 2026  
**Live site:** https://beena-auto.vercel.app/  
**Local branch:** `feature/aeo-geo-improvements` at `22cf945`

## Summary

The site is not issue-free. The local production build succeeds, but production serves homepage HTML at `/faq`, the live sitemap omits `/faq`, unknown URLs also receive homepage HTML, and lint reports one error and one warning. Search Console is not connected, so no recrawl or indexing request was submitted.

## Verified production findings

- `/`, `/faq`, `/sitemap.xml`, `/robots.txt`, `/products/0`, `/models/honda-city`, and an unknown path returned HTTP 200.
- The raw HTML at `/faq` has the homepage title, a canonical to `/`, and the homepage H1. An unknown path has the same homepage title and canonical. This can cause a soft 404 or stop Google from understanding the FAQ URL as a distinct page.
- The live sitemap has 131 unique URLs and does not list `/faq`. Its `Last-Modified` response header was 22 December 2026, with a high cache age at check time.
- The homepage itself includes a visible FAQ section, but that does not substitute for a correctly rendered `/faq` page.

## Local verification

- `npm run build` succeeds and prerenders 132 routes, including `/faq`.
- `npm run lint` fails at `src/components/Navbar.jsx:28` for `react-hooks/set-state-in-effect` and warns at `src/pages/Products.jsx:120` about the missing `categorySlug` dependency.
- Local source code includes FAQ metadata and route generation. The production response does not match that local build output.

## SEO, AEO and GEO assessment

- **SEO:** Main pages have useful page-specific metadata in the local prerender. Production FAQ metadata is wrong, sitemap and build disagree, and unknown paths return homepage HTML with HTTP 200. These are the current technical priorities.
- **AEO:** The homepage and model pages provide visible question-and-answer content and the local FAQ page has structured data. Keep answers specific and fact-checked. Structured data alone does not guarantee a search feature or inclusion in AI answers.
- **GEO/local discovery:** The site exposes a Mumbai address, phone, hours and service area. Confirm every business detail and claims about authenticity, stock and same-day shipping against current business records and keep them consistent with the verified Google Business Profile. Add only official profile URLs to `sameAs`.
- **Product content:** Product pages have fitment and quote paths. Verify that each compatibility claim and stock label is accurate. Structured product markup should reflect visible facts and avoid invented prices or availability.

## Recommended order

1. Deploy the current build, then check that `/faq` returns FAQ-specific initial HTML, title, description, self-canonical and visible answers.
2. Confirm the deployed sitemap includes `/faq` and contains only canonical, useful URLs.
3. Fix unknown-route behavior so nonexistent paths do not return homepage HTML with HTTP 200 and the homepage canonical.
4. Resolve the lint error and warning.
5. Verify business and product facts, then update or submit `https://beena-auto.vercel.app/sitemap.xml` in Google Search Console.
6. In Search Console URL Inspection, inspect `/faq` and the previously pending URL, then request indexing for corrected pages. Search Console access was unavailable during this audit, and Google controls crawl and indexing timing.

## Source fixes applied — 26 December 2026

- Removed the site-wide rewrite to `/index.html` so Vercel can serve the prerendered route files and return a real 404 for unmatched URLs.
- Added a generated `404.html` with the existing not-found content and `noindex` metadata.
- Removed the navigation state update effect that failed lint and closed the mobile menu when the logo is clicked.
- Added the missing `categorySlug` dependency to the product SEO memo.
- Rebuilt successfully: 132 prerendered routes, including `/faq`; generated sitemap includes 132 URLs and `/faq`.
- Lint now passes with no errors or warnings.

These source fixes are not deployed. Vercel CLI returned `Logged out`, and no linked Vercel project is present in the workspace. Production checks will remain unchanged until the project is authenticated and deployed.

