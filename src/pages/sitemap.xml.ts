import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { areas } from '../config/areas';

/** Sitemap XML gerado no build com todas as páginas públicas. */
export const GET: APIRoute = async ({ site }) => {
  const posts = await getCollection('artigos', ({ data }) => !data.draft);
  const today = new Date().toISOString().slice(0, 10);
  const pages: { path: string; lastmod?: string; priority: string }[] = [
    { path: '/', priority: '1.0' },
    { path: '/o-escritorio', priority: '0.8' },
    { path: '/areas-de-atuacao', priority: '0.9' },
    ...areas.map((a) => ({ path: `/areas-de-atuacao/${a.slug}`, priority: '0.8' })),
    { path: '/equipe', priority: '0.7' },
    { path: '/conteudos', priority: '0.7' },
    ...posts.map((p) => ({
      path: `/conteudos/${p.id}`,
      lastmod: (p.data.updated ?? p.data.date).toISOString().slice(0, 10),
      priority: '0.6',
    })),
    { path: '/contato', priority: '0.7' },
    { path: '/politica-de-privacidade', priority: '0.3' },
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((p) => `  <url><loc>${new URL(p.path, site).href}</loc><lastmod>${p.lastmod ?? today}</lastmod><priority>${p.priority}</priority></url>`)
  .join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
