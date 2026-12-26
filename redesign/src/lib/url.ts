/**
 * Address of a page or file of this site. The site may live in a folder of the domain (SITE_BASE, see
 * astro.config.mjs), so every link to something of its own goes through here. Pages end in a slash: without it the
 * server answers with a redirect first.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '')
export const url = (path: string) => base + path
