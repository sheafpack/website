import type { APIRoute } from 'astro';
import { newsPosts } from '../../lib';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const posts = await newsPosts();
  const items = posts.map((p) => {
    const link = new URL(`/news/${p.id}/`, site).href;
    return `<item><title>${esc(p.data.title)}</title><link>${link}</link><guid>${link}</guid>` +
      `<pubDate>${p.data.date.toUTCString()}</pubDate>` +
      (p.data.summary ? `<description>${esc(p.data.summary)}</description>` : '') + `</item>`;
  });
  const xml = `<?xml version="1.0" encoding="utf-8"?><rss version="2.0"><channel>` +
    `<title>Sheaf news</title><link>${new URL('/news/', site).href}</link>` +
    `<description>News about Sheaf, the open format for Bible study resources.</description><language>en</language>` +
    items.join('') + `</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
