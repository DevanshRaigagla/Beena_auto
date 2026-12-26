import { ALL_PRODUCTS } from './src/data/products.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, 'dist');
const ssrDir = path.resolve(__dirname, 'dist-ssr');
const BASE_URL = 'https://beena-auto.vercel.app';
const DEFAULT_IMAGE = `${BASE_URL}/logo.png`;

function escapeAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeText(str = '') {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function replaceMeta(html, attr, name, content) {
  if (!content) return html;
  const escaped = escapeAttr(content);
  const pattern = new RegExp(`<meta\\s+${attr}="${name}"\\s+content="[^"]*"\\s*/?>`, 'i');
  if (pattern.test(html)) {
    return html.replace(pattern, `<meta ${attr}="${name}" content="${escaped}" />`);
  }
  return html.replace('</head>', `  <meta ${attr}="${name}" content="${escaped}" />\n  </head>`);
}

function applySeoToHtml(template, appHtml, seo) {
  let out = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  if (!seo) return out;

  const fullCanonical = seo.canonical ? `${BASE_URL}${seo.canonical}` : `${BASE_URL}/`;
  const ogImg = seo.ogImage || DEFAULT_IMAGE;

  if (seo.title) {
    out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeText(seo.title)}</title>`);
  }

  out = replaceMeta(out, 'name', 'description', seo.description);

  if (seo.noindex) {
    out = replaceMeta(out, 'name', 'robots', 'noindex, nofollow');
    out = replaceMeta(out, 'name', 'googlebot', 'noindex, nofollow');
  }

  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeAttr(fullCanonical)}" />`
  );

  out = replaceMeta(out, 'property', 'og:title', seo.title);
  out = replaceMeta(out, 'property', 'og:description', seo.description);
  out = replaceMeta(out, 'property', 'og:url', fullCanonical);
  out = replaceMeta(out, 'property', 'og:image', ogImg);

  out = replaceMeta(out, 'name', 'twitter:title', seo.title);
  out = replaceMeta(out, 'name', 'twitter:description', seo.description);
  out = replaceMeta(out, 'name', 'twitter:image', ogImg);

  if (seo.schema) {
    const jsonLd = JSON.stringify(seo.schema, null, 2).replace(/<\/script/gi, '<\\/script');
    const schemaScript = `<script type="application/ld+json" data-page-schema="true">\n${jsonLd}\n    </script>`;
    const templateSchema = /<script\s+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/i;
    out = templateSchema.test(out)
      ? out.replace(templateSchema, schemaScript)
      : out.replace('</head>', `  ${schemaScript}\n  </head>`);
  } else {
    // The HTML template's default store schema only describes the homepage.
    // Do not copy it onto pages that have no page-specific structured data.
    out = out.replace(/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i, '');
  }

  return out;
}

async function run() {
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const ssrEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
  const { render } = await import(ssrEntryUrl);

  const staticRoutes = [
    '/',
    '/about',
    '/categories',
    '/models',
    '/products',
    '/quote',
    '/contact',
    '/policies',
    '/faq',
  ];

  const modelIds = [
    'honda-city', 'honda-amaze', 'honda-civic', 'honda-jazz', 'honda-wr-v',
    'honda-cr-v', 'honda-elevate', 'bmw-3', 'bmw-x5', 'bmw-5',
    'mercedes-c', 'mercedes-e', 'mercedes-gle',
  ];

  const categorySlugs = [
    'engine-parts', 'brake-parts', 'suspension-parts', 'steering-parts',
    'transmission', 'filters', 'cooling-system', 'electrical-parts', 'body-parts',
  ];

  const routes = [
    ...staticRoutes,
    ...categorySlugs.map((c) => `/spare-parts/${c}`),
    ...modelIds.map((m) => `/models/${m}`),
    ...ALL_PRODUCTS.map(({ id }) => `/products/${id}`),
  ];

  // Dynamically generate sitemap.xml for both dist/ and public/ so every build stays in sync
  const sitemapMeta = (route) => {
    if (route === '/') return { changefreq: 'weekly', priority: '1.0' };
    if (route === '/categories' || route === '/models' || route === '/products' || route.startsWith('/spare-parts/')) {
      return { changefreq: 'weekly', priority: '0.9' };
    }
    if (route.startsWith('/models/') || route === '/about') return { changefreq: 'weekly', priority: '0.8' };
    if (route.startsWith('/products/') || route === '/quote' || route === '/contact') return { changefreq: 'weekly', priority: '0.7' };
    return { changefreq: 'yearly', priority: '0.4' };
  };

  const sitemapEntries = routes
    .map((route) => {
      const { changefreq, priority } = sitemapMeta(route);
      return [
        '  <url>',
        `    <loc>${BASE_URL}${route}</loc>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"',
    '        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9',
    '        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">',
    sitemapEntries,
    '</urlset>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.resolve(__dirname, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

  for (const route of routes) {
    const { html: appHtml, seo } = render(route);
    const fullHtml = applySeoToHtml(template, appHtml, seo);
    const outFile =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.slice(1), 'index.html');
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, fullHtml, 'utf8');
  }

  // Vercel serves this file with an HTTP 404 for paths that do not match a
  // prerendered route. Keep the not-found content and noindex metadata useful
  // while allowing the platform to return the correct status code.
  const { html: notFoundHtml, seo: notFoundSeo } = render('/not-found');
  const fullNotFoundHtml = applySeoToHtml(template, notFoundHtml, notFoundSeo);
  fs.writeFileSync(path.join(distDir, '404.html'), fullNotFoundHtml, 'utf8');

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`✅ Pre-rendered ${routes.length} routes into client/dist`);
}

run().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
