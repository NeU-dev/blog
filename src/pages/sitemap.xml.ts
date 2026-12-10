import type { APIRoute } from 'astro';

// 公開しているページはトップページだけ
export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? new URL('https://neu-dev.net');
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url>',
    `    <loc>${new URL('/', baseUrl).href}</loc>`,
    '  </url>',
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
