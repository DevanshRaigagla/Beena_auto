/**
 * useSEO – Dynamic per-page SEO meta + JSON-LD schema injector
 * Usage: call useSEO(config) at the top of each page component.
 */

import { useEffect, useContext } from 'react';
import { SeoContext } from './SeoContext';

const BASE_URL = 'https://beena-auto.vercel.app';
const DEFAULT_IMAGE = `${BASE_URL}/logo.png`;

function setMeta(name, content, attr = 'name') {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href) {
  if (!href) return;
  let el = document.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function injectSchema(schema) {
  // Remove any previously injected per-page schema
  document.querySelectorAll('script[data-page-schema]').forEach(s => s.remove());
  if (!schema) return;
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-page-schema', 'true');
  script.textContent = JSON.stringify(schema, null, 2);
  document.head.appendChild(script);
}

/**
 * @param {Object} config
 * @param {string} config.title        – Full page <title>
 * @param {string} config.description  – Meta description (150-160 chars)
 * @param {string} config.keywords     – Comma-separated keyword string
 * @param {string} config.canonical    – Canonical URL path e.g. '/categories'
 * @param {Object} [config.schema]     – JSON-LD object (any Schema.org type)
 * @param {string} [config.ogImage]    – OG image URL (defaults to logo)
 * @param {boolean} [config.noindex]   – Set true for 404/private pages
 */
export function useSEO(config) {
  const { title, description, keywords, canonical, schema, ogImage, noindex = false } = config;
  const captureSeo = useContext(SeoContext);

  if (captureSeo) {
    captureSeo(config);
  }

  useEffect(() => {
    // Title
    if (title) document.title = title;

    // Core meta
    setMeta('description', description);
    setMeta('keywords', keywords);

    // Robots
    if (noindex) {
      setMeta('robots', 'noindex, nofollow');
      setMeta('googlebot', 'noindex, nofollow');
    } else {
      setMeta('robots', 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');
      setMeta('googlebot', 'index, follow');
    }

    // Canonical
    if (canonical) setLink('canonical', `${BASE_URL}${canonical}`);

    // Open Graph
    setMeta('og:title', title, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:url', `${BASE_URL}${canonical || '/'}`, 'property');
    setMeta('og:image', ogImage || DEFAULT_IMAGE, 'property');
    setMeta('og:type', 'website', 'property');
    setMeta('og:site_name', 'Beena Auto Accessories', 'property');
    setMeta('og:locale', 'en_IN', 'property');

    // Twitter Card
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', ogImage || DEFAULT_IMAGE);

    // JSON-LD Schema
    injectSchema(schema);
  }, [title, description, keywords, canonical, schema, ogImage, noindex]);
}
