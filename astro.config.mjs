// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import vercel from '@astrojs/vercel';

// Na Vercel (variável VERCEL definida no build) usa o adaptador da Vercel;
// em qualquer outro lugar, servidor Node standalone.
const onVercel = !!process.env.VERCEL;

// URL pública do site (usada em canonical, Open Graph e sitemap).
// Defina SITE_URL no ambiente de build, ex.: https://www.seudominio.com.br
const SITE_URL =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  'https://www.seudominio.com.br';

export default defineConfig({
  site: SITE_URL,
  // Páginas são estáticas por padrão; somente /api/contato roda no servidor.
  output: 'static',
  adapter: onVercel ? vercel() : node({ mode: 'standalone' }),
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  image: {
    responsiveStyles: true,
  },
  security: { checkOrigin: true },
});
