import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Artigos jurídicos — um arquivo Markdown por artigo em src/content/artigos/.
 * O nome do arquivo vira a URL: /conteudos/<nome-do-arquivo>
 */
const artigos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artigos' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().max(110),
      excerpt: z.string().max(240),
      category: z.enum(['Direito Civil', 'Direito Trabalhista', 'Direito Empresarial', 'Direito de Família', 'Direito Imobiliário']),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: z.string(),
      cover: image(),
      coverAlt: z.string(),
      tags: z.array(z.string()).default([]),
      /** true = conteúdo demonstrativo, pendente de revisão jurídica */
      demo: z.boolean().default(false),
      draft: z.boolean().default(false),
    }),
});

export const collections = { artigos };
