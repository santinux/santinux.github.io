import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
    loader: glob({ base: './src/content/articles', pattern: '**/*.{md,mdx}' }),
    schema: z.object({
        title: z.string(),
        author: z.string(),
        description: z.string(),
        publicationDate: z.date(),
        updatedDate: z.date().optional(),
        readTime: z.string(),
        tags: z.array(z.string()).optional(),
        image: z.object({
            url: z.string(),
            alt: z.string()
        }).optional(),
    })
});

const guides = defineCollection({
    loader: glob({ base: './src/content/guides', pattern: '**/*.{md,mdx}' }),
    schema: z.object({
        title: z.string(),
        author: z.string(),
        description: z.string(),
        publicationDate: z.date(),
        updatedDate: z.date().optional(),
        readTime: z.string(),
        tags: z.array(z.string()).optional(),
        image: z.object({
            url: z.string(),
            alt: z.string()
        }).optional(),
    })
});

const notes = defineCollection({
    loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
    schema: z.object({
        title: z.string(),
        author: z.string(),
        description: z.string(),
        publicationDate: z.date(),
        updatedDate: z.date().optional(),
        readTime: z.string(),
        tags: z.array(z.string()).optional(),
        image: z.object({
            url: z.string(),
            alt: z.string()
        }).optional(),
    })
});

const projects = defineCollection({
    loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
    schema: z.object({
        title: z.string(),
        author: z.string(),
        description: z.string(),
        publicationDate: z.date(),
        updatedDate: z.date().optional(),
        readTime: z.string(),
        tags: z.array(z.string()).optional(),
        image: z.object({
            url: z.string(),
            alt: z.string()
        }).optional(),
    })
});

export const collections = { articles, guides, notes, projects };
