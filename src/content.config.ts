import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Build log: one post per file. `ai` is shown on the post as a plain line saying how much AI was involved.
const log = defineCollection({
  loader: glob({ base: './src/content/log', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    ai: z.string().min(10),
    draft: z.boolean().default(false),
  }),
});

export const collections = { log };
