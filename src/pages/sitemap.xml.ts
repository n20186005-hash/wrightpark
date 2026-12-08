import type { APIRoute } from 'astro';
import { siteConfig } from '../config';
import { htmlLangAttr, languagesList } from '../i18n/ui';
import { nearbyPath, places } from '../lib/nearby';
import { topicKeys } from '../lib/topics';

export const GET: APIRoute = () => {
  const root = siteConfig.baseUrl;
  const pageGroups = [
    (lang: string) => `/${lang}/`,
    ...Object.keys(topicKeys).map((slug) => (lang: string) => `/${lang}/${slug}/`),
    (lang: typeof languagesList[number]) => nearbyPath(lang),
    ...places.map(({ slug }) => (lang: typeof languagesList[number]) => nearbyPath(lang, slug)),
  ];
  const entries = pageGroups.flatMap((path) => {
    const links = [
      ...languagesList.map((lang) => [htmlLangAttr(lang), root + path(lang)]),
      ['x-default', root + path(path('en') === '/en/' ? 'en' : 'tl')],
    ].map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}" />`).join('\n');
    return languagesList.map((lang) => `  <url>\n    <loc>${root + path(lang)}</loc>\n${links}\n  </url>`);
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
  ].join('\n');
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
