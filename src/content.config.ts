import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/** Insights: one Markdown file per article in src/content/insights/. */
const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum(['Guide', 'Checklist', 'Article']),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default('Smarkitals Group editorial team'),
    status: z.enum(['published', 'draft', 'awaiting-approval']).default('draft'),
    featured: z.boolean().default(false),
    capabilities: z.array(z.string()).default([]),
    solutions: z.array(z.string()).default([]),
    ogImage: z.string().optional(),
  }),
});

export const collections = { insights };
