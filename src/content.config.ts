import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Everything here can be edited in Sveltia CMS (/admin/). Keep the fields in
// step with public/admin/config.yml.

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

const home = defineCollection({
  loader: glob({ pattern: 'home.yaml', base: './src/content/settings' }),
  schema: z.object({
    headline: z.string(),
    intro: z.string(),
    status: z.string(),
    features: z.array(z.object({ title: z.string(), text: z.string() })),
  }),
});

export const collections = { news, pages, home };
