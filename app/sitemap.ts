import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://tqc-jp.com';
  const currentDate = new Date().toISOString();

  const pages = [
    '',
    '/t-homes',
    '/keibai-koubai',
    '/b2b-supply',
    '/kigyoulist',
    '/contact',
  ];

  const locales = ['', '/en', '/vi'];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const page of pages) {
    for (const locale of locales) {
      // Root "/" serves Japanese homepage directly (200 OK); Japanese subpages live at "/ja/*" (200 OK)
      // Avoid listing non-prefixed Japanese subpages like "/kigyoulist" which 301 redirect to "/ja/kigyoulist"
      const effectiveLocale = locale === '' && page !== '' ? '/ja' : locale;
      const url = page === '' && effectiveLocale === '' ? `${baseUrl}/` : `${baseUrl}${effectiveLocale}${page}`;
      sitemapEntries.push({
        url,
        lastModified: currentDate,
        changeFrequency: page === '' ? 'daily' : 'weekly',
        priority: page === '' ? 1.0 : 0.8,
      });
    }
  }

  return sitemapEntries;
}

