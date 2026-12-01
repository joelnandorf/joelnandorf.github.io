import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    heading: z.string(),
    intro: z.string(),
    email: z.string().email(),
  }),
});

const experiments = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experiments' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    status: z.enum(['Pågår', 'Klar', 'Parkerad']).default('Klar'),
    // Sökväg på nandorf.dev (t.ex. /lab/min-demo/) eller full URL.
    url: z.string().optional(),
    tools: z.array(z.string()).default([]),
    // Claude Code-plugins och skills som användes, med länk till repot om det finns.
    plugins: z
      .array(z.object({ name: z.string(), url: z.string().url().optional() }))
      .default([]),
    skills: z.array(z.string()).default([]),
    screenshots: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string().optional(),
        }),
      )
      .default([]),
    // Utkast syns bara i dev-servern.
    draft: z.boolean().default(false),
  }),
});

export const collections = { pages, experiments };
