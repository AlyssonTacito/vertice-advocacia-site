// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';

// URL pública do site (usada em canonical, Open Graph e sitemap).
// Defina SITE_URL no ambiente de build, ex.: https://www.seudominio.com.br
const SITE_URL = process.env.SITE_URL || 'https://www.seudominio.com.br';

export default defineConfig({
  site: SITE_URL,
  // Páginas são estáticas por padrão; somente /api/contato roda no servidor.
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  image: {
    responsiveStyles: true,
  },
  security: { checkOrigin: true },
});
