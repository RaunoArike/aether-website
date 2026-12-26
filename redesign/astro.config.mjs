import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'

export default defineConfig({
  site: 'https://aether-ai-research.org',
  // The folder of the domain the site lives in. The deploy sets it as long as another site is the main page.
  base: process.env.SITE_BASE || '/',
  integrations: [mdx(), react()],
  // Astro 7 strips whitespace between inline elements by default, which glues words together in prose.
  compressHTML: true,
  devToolbar: { enabled: false },
})
