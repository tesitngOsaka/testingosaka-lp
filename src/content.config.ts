// 1. Import utilities from `astro:content`, `astro/loaders`, and `astro/zod`
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Treat timezone-less date/datetime strings in frontmatter as JST (+09:00)
// so UTC build environments (e.g. Cloudflare Pages) don't shift publishDate by 9 hours.
const NAIVE_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const NAIVE_DATETIME_RE = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/;

const jstDateSchema = z.preprocess((value) => {
  if (typeof value !== 'string') return value;
  const trimmed = value.trim();
  if (NAIVE_DATE_RE.test(trimmed)) {
    return `${trimmed}T00:00:00+09:00`;
  }
  if (NAIVE_DATETIME_RE.test(trimmed)) {
    return `${trimmed.replace(' ', 'T')}+09:00`;
  }
  return trimmed;
}, z.coerce.date());

// 2. Define your collection(s)
const blogCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) => z.object({
    draft: z.boolean(),
    title: z.string(),
    snippet: z.string(),
    image: z.object({
      src: z.union([image(), z.string()]),
      alt: z.string(),
    }),
    publishDate: jstDateSchema,
    author: z.string().default('Astroship'),
    category: z.string(),
    tags: z.array(z.string()),
  }),
});

const docsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    publishDate: jstDateSchema.optional(),
    order: z.number().optional(),
  }),
});

const teamCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/team' }),
  schema: ({ image }) => z.object({
    draft: z.boolean(),
    name: z.string(),
    title: z.string(),
    avatar: z.object({
      src: z.union([image(), z.string()]),
      alt: z.string(),
    }),
    publishDate: jstDateSchema,
    link: z.string().optional(),
    bio: z.string().optional(),
  }),
});

// 3. Export a single `collections` object to register your collection(s)
//    This key should match your collection directory name in "src/content"
export const collections = {
  'blog': blogCollection,
  'team': teamCollection,
  'docs': docsCollection,
};
