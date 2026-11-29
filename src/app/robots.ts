import type { MetadataRoute } from 'next';

// Next.js fetches "page data" for the links on a page in the background, at
// addresses like /some-page/?_rsc=abc12, and Google's renderer follows them.
// On londonnightguide they were about a fifth of all Google's requests in the
// 90 days to 28 November 2026 (Search Console, Crawl stats). A page does not
// need them to render, because its HTML already holds the content, so crawlers
// are told to skip them. Nothing a page needs (HTML, scripts, styles, images)
// is disallowed.
const PAGE_DATA = ['/*?_rsc=', '/*&_rsc='];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: PAGE_DATA,
      crawlDelay: 2,
    },
    sitemap: 'https://londonclubstonight.com/sitemap.xml',
  };
}
