import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localizedString = z.object({
  en: z.string(),
  es: z.string(),
});

const localizedStringArray = z.object({
  en: z.array(z.string()),
  es: z.array(z.string()),
});

const screenshotSchema = z.object({
  src: z.string(),
  alt: localizedString,
  caption: localizedString.optional(),
});

const changelogEntrySchema = z.object({
  version: z.string(),
  date: z.string(),
  notes: localizedStringArray,
});

const games = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/games' }),
  schema: z.object({
    slug: z.string(),
    order: z.number(),
    featured: z.boolean().default(true),
    title: z.string(),
    platforms: z.array(z.enum(['android', 'ios', 'pc'])),
    status: z.enum(['coming-soon', 'released', 'in-development']),
    accentColor: z.string().default('#f59e0b'),
    coverImage: z.string(),
    tagline: localizedString,
    summary: localizedString,
    description: localizedString,
    features: localizedStringArray,
    storeLinks: z
      .object({
        googlePlay: z.string().url().optional(),
        appStore: z.string().url().optional(),
        steam: z.string().url().optional(),
        itch: z.string().url().optional(),
      })
      .default({}),
    trailerUrl: z.string().url().optional(),
    screenshots: z.array(screenshotSchema).default([]),
    changelog: z.array(changelogEntrySchema).default([]),
  }),
});

const unityAssetModules = import.meta.glob<{ default: Record<string, unknown> }>(
  './content/unity-assets/*.json',
  { eager: true },
);

const unityAssets = defineCollection({
  loader: () =>
    Object.entries(unityAssetModules).map(([filePath, mod]) => {
      const id = filePath.split('/').pop()?.replace(/\.json$/, '') ?? filePath;
      return { id, ...(mod.default ?? mod) };
    }),
  schema: z.object({
    slug: z.string(),
    order: z.number(),
    title: z.string(),
    category: localizedString,
    unityVersion: z.string(),
    status: z.enum(['coming-soon', 'released']),
    coverImage: z.string().optional(),
    tagline: localizedString,
    description: localizedString,
    features: localizedStringArray,
    links: z
      .object({
        assetStore: z.string().url().optional(),
        github: z.string().url().optional(),
        docs: z.string().url().optional(),
      })
      .default({}),
    screenshots: z.array(screenshotSchema).default([]),
    changelog: z.array(changelogEntrySchema).default([]),
  }),
});

export const collections = { games, unityAssets };
