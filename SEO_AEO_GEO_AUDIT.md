# Beena Auto SEO, AEO and GEO audit

**Audit date:** 22 December 2026  
**Website reviewed:** https://beena-auto.vercel.app/  
**Code reviewed:** local branch `feature/aeo-geo-improvements`

## Executive summary

The site has a sound technical starting point. It serves prerendered pages, exposes a public XML sitemap and robots.txt, and has model, category and product routes with page-level metadata. In the live Search Console screenshots, however, the sitemap submission list is empty, the indexed-pages report says no pages could be indexed in the last 90 days, and one URL is pending validation under “Crawled — currently not indexed.”

The live sitemap was checked separately. It contains 131 URLs, and each URL returned HTTP 200 with a canonical URL matching its own page when checked. This confirms reachability and canonical consistency for those responses. It does not show that Google has crawled or indexed every URL.

The most important work is to submit the live sitemap in Search Console, identify the one pending URL, and improve accuracy and distinctiveness on product and model pages. The local branch includes an FAQ page and related improvements, but they are not deployed and therefore cannot yet affect Google’s view of the live site.

## Search Console evidence

- **Sitemaps:** The submitted sitemap table shows zero entries. Submit `sitemap.xml` for the `https://beena-auto.vercel.app/` property and check its status and discovered-page count.
- **Indexed pages:** The shared report says “No pages could be indexed in the last 90 days.” The earlier chart also showed zero indexed and one not indexed. Treat this as Search Console reporting no indexed pages for this property at that report date.
- **Crawled, currently not indexed:** One URL is listed. Validation began on 6 December 2026, with one pending and zero failed. The screenshot gives a last crawl date of 29 November 2026, but the URL itself is obscured. The exact URL and its URL Inspection details are still needed for a page-specific diagnosis.
- **Scope:** Search Console screenshots do not show a “Discovered — currently not indexed” row. They do not establish whether Google has crawled every URL in the sitemap.

## Live technical checks

| Area | Finding | Assessment |
|---|---|---|
| Sitemap availability | `/sitemap.xml` loads and contains 131 URLs | Good technical availability |
| Sitemap submission | Search Console shows no submitted sitemap | High-priority discovery gap |
| Sitemap URL responses | All 131 listed URLs returned HTTP 200 when checked | No widespread response failure found |
| Canonicals | Each checked sitemap URL declared a matching canonical | No widespread canonical mismatch found |
| Robots.txt | Public, allows general crawling and references the sitemap | No broad block found |
| Prerendering | Build prerenders app routes into HTML | Useful for crawler access |
| New FAQ route | Local branch includes `/faq`, but it is absent from the live sitemap | Not visible to Google until deployed |
| Live `/faq` metadata | Live `/faq` returned homepage title, description and canonical during the check | Fix through deployment and verify live output |

## Findings by priority

### High priority

#### 1. Submit and verify the sitemap

The sitemap file is available, but the Search Console screenshot shows that no sitemap has been submitted for the property. Submit `sitemap.xml`, then record the status, last read time and discovered URL count. The sitemap is a discovery signal and does not guarantee that submitted URLs will be indexed.

#### 2. Diagnose the pending URL

Copy the URL from the validation details with the tooltip dismissed. In URL Inspection, compare the user-declared canonical with Google’s selected canonical, confirm the last crawl result and inspect the rendered HTML. The present screenshots do not reveal enough information to name the page or prescribe its exact repair.

#### 3. Unify product data and remove generic fitment fallbacks

The catalog uses `ALL_PRODUCTS` in `src/data/products.js`, while product detail pages use a separate hard-coded product map and a generic fallback such as “All Honda Models.” These sources can disagree about names, compatibility, OEM references, images and stock. Consolidate the data and only publish fitment claims that are supported for that part. If a route has no real product, return a proper not-found response and exclude it from the sitemap.

#### 4. Correct product offer structured data

Product-list structured data marks entries as `InStock` and supplies INR currency without a price. Product detail markup also creates an `Offer` without a price. Availability should match verified stock. For Google product snippets, `Offer.price` or `priceSpecification.price` is required when an Offer is used. If the business quotes prices individually and has no public offer price, omit Offer markup instead of inventing a price. [Google Product snippet documentation](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)

### Medium priority

#### 5. Make model pages specific and fact-checked

Model pages include model-specific headings and FAQs, which is helpful. Some answers make broad claims about 100% genuine parts, same-day shipping and workshop rates. Verify those statements against actual business policy and inventory. Page descriptions currently depend on a compatible-product count, so check for pages with zero or very few matched products and avoid presenting them as broad product collections.

#### 6. Improve product-page usefulness

Add accurate, visible details when available, such as part number, vehicle year and variant fitment, engine or transmission notes, actual stock state, image, warranty or return information, and a clear quote path. Existing quote-based pricing is fine; structured data should reflect what customers can see.

#### 7. Verify local business information

The contact page has local business structured data and the homepage has an `AutoPartsStore` entity. Confirm name, address, phone, coordinates and opening hours against the real business listing. The contact schema currently represents Sunday as `00:00` to `00:00`; if the shop is closed Sunday, omit Sunday hours rather than encoding this as an opening period. The homepage `sameAs` list is empty. Add only verified profiles such as the official Google Business Profile, Instagram or Facebook page.

#### 8. Deploy and verify the FAQ page

The branch adds a useful, visible FAQ route and internal links. It is not live yet. After review and deployment, confirm `/faq` returns a unique title, description, self-referencing canonical and the FAQ page body in the initial HTML. Add it to the live sitemap through the build process. FAQ structured data can describe the content, but Google generally limits FAQ rich results to well-known government and health websites. It should not be treated as an indexing shortcut. [Google FAQ rich result update](https://developers.google.com/search/blog/2023/08/howto-faq-changes)

### Ongoing GEO and AEO work

- Keep concise, direct answers to customer questions on useful pages, with visible supporting details and links to quotes or contact information.
- Maintain consistent business details across the site and real business profiles.
- Add editorial pages only when they provide original, practical value, such as fitment checks, OEM-number guidance or parts buying advice.
- Avoid generating many near-identical pages for keyword variations. Google’s current guidance emphasizes helpful content and says there is no special schema markup required for its generative AI search features. [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- Track Search Console impressions, clicks and indexed URLs, and use genuine customer reviews and reputable automotive mentions to establish external trust.

## Branch changes already made

The current local branch is `feature/aeo-geo-improvements`. It contains uncommitted work from the first implementation round:

- New FAQ page with visible answers, page metadata, FAQ structured data and links.
- Homepage FAQ addition and link to the FAQ page.
- Additional model pricing question and product fitment guidance.
- Sitemap route generation adjusted to include the new FAQ and catalog product IDs.
- Sitemap modification dates removed because the generated dates did not represent actual per-page updates.

The local build previously generated 132 prerendered routes. None of these changes have been committed, pushed or deployed. Verify the current branch diff and complete a production build before proposing deployment.

## Recommended action order

1. Submit the current live `sitemap.xml` in Search Console and record the read status and discovered count.
2. Reveal and inspect the pending URL, then address its canonical or content issue based on URL Inspection.
3. Consolidate catalog and product-detail data; remove unsupported compatibility and stock claims.
4. Correct product structured data to match visible pricing and availability.
5. Verify local business facts, especially Sunday hours and official profile links.
6. Review and deploy the local FAQ and prerender/sitemap changes. After deployment, verify the live `/faq` response, its canonical and the updated sitemap.
7. Request indexing for a small set of important URLs after confirming each live page is correct. Recheck the report after Google recrawls; neither sitemap submission nor an indexing request guarantees inclusion.

## Limits of this audit

Search Console account access is not connected in this session. Search Console findings above come from the screenshots supplied by the site owner. The one affected URL is not readable in the screenshots, so its specific cause remains undetermined. The live URL check verifies HTTP responses and canonical tags, not Googlebot’s crawl history, page quality decisions, external link profile, or indexing outcome. No further code changes were made while preparing this audit.
