import { defineCollection, z } from 'astro:content';

// Колекція спогадів — короткі цитати від рідних і побратимів
const memoriesCollection = defineCollection({
  type: 'content', // Markdown-файли
  schema: z.object({
    author: z.string(),                    // "Мама", "Наречена"
    relation: z.string(),                  // "Родина", "Побратим, 78-й полк"
    locale: z.enum(['ua', 'en']),
    featured: z.boolean().default(false),  // Чи показувати на головній
    order: z.number().default(0),          // Порядок виводу
    publishedAt: z.date(),
  }),
});

// Колекція історій — довші розповіді з фото
const storiesCollection = defineCollection({
  type: 'content',
  schema: ({ image }) => z.object({
    title: z.string(),
    locale: z.enum(['ua', 'en']),
    coverImage: image().optional(),        // Оптимізована картинка
    coverAlt: z.string().optional(),
    excerpt: z.string(),                   // Короткий опис
    period: z.string().optional(),         // "2014 — 2016"
    publishedAt: z.date(),
  }),
});

// Біографія — один великий документ
const biographyCollection = defineCollection({
  type: 'content',
  schema: z.object({
    locale: z.enum(['ua', 'en']),
    sections: z.array(z.object({
      id: z.string(),
      title: z.string(),
    })),
  }),
});

export const collections = {
  memories: memoriesCollection,
  stories: storiesCollection,
  biography: biographyCollection,
};
