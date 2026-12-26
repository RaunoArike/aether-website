import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'
import { showDrafts } from './lib/drafts'

const POSTS = './src/content/posts'

/**
 * Drafts have to be left out here, before they are loaded: a post that is only filtered out later still has its
 * figures and data compiled into the build as unused files. A post counts as a draft until it says `draft: false`.
 */
const isDraft = (slug: string) => !/^draft:\s*false\s*$/m.test(readFileSync(`${POSTS}/${slug}/index.mdx`, 'utf8').split(/^---\s*$/m)[1] ?? '')
const hidden = showDrafts || !existsSync(POSTS) ? [] : readdirSync(POSTS).filter(slug => existsSync(`${POSTS}/${slug}/index.mdx`) && isDraft(slug))

// A post is a folder: src/content/posts/<slug>/index.mdx plus whatever figures and data it needs.
// Everything it imports stays in that folder, so deleting the folder deletes the post.
const posts = defineCollection({
  loader: glob({ pattern: ['*/index.mdx', ...hidden.map(slug => `!${slug}/index.mdx`)], base: POSTS, generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z.object({
    title: z.string(),
    /** ISO date, or year and month. */
    date: z.string(),
    kind: z.enum(['Paper', 'Blog post']).default('Blog post'),
    venue: z.string().default('Aether'),
    area: z.enum(['evidence', 'technical']),
    /** One of the four shown under its area on the home page. */
    spotlight: z.boolean().default(false),
    authors: z.array(z.string()),
    summary: z.string(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    /** Drafts show up in the dev server but are left out of `npm run build` (set DRAFTS=1 to include them). */
    draft: z.boolean().default(true),
    /** Shown at the top of the post. */
    notice: z.string().optional(),
  }),
})

const pages = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/pages' }),
  schema: z.object({ title: z.string(), notice: z.string().optional() }),
})

export const collections = { posts, pages }
