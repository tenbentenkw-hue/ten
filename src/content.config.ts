import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const workshops = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/workshops' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['パン教室', 'コーヒー教室', 'お茶教室', 'クラフト教室']),
    tag: z.string().optional(),
    duration: z.string(),
    price: z.string(),
    capacity: z.string(),
    summary: z.string(),
    order: z.number().default(99),
    featured: z.boolean().default(false),
  }),
});

export const collections = { workshops };
