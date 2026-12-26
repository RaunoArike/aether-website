import { getCollection } from 'astro:content'
import type { Author, Publication } from '@/data/publications'
import { publications } from '@/data/publications'
import { showDrafts } from '@/lib/drafts'
import { url } from '@/lib/url'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "Jan 28, 2026", or "May 2026" when the day isn't known. Parsed by hand so no timezone can shift the day. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return d ? `${MONTHS[m - 1]} ${d}, ${y}` : `${MONTHS[m - 1]} ${y}`
}

/** People who wrote the piece as part of Aether, so their names can carry a little more weight in a list. */
const AETHER = new Set(['Rauno Arike', 'Dennis Akar', 'Vladimir Ivanov', 'Joey Yudelson', 'Rohan Subramani', 'Shubhorup Biswas'])

export const authorsOf = (p: Publication): (Author & { aether: boolean })[] =>
  p.authors.map(a => {
    const author = typeof a === 'string' ? { name: a } : a
    return { ...author, aether: AETHER.has(author.name) }
  })

/** All authors in one line. Long lists are cut after `showAuthors`, as they are in the full lists. */
export function authorLine(p: Publication): string {
  const names = authorsOf(p).map(a => a.name)
  const shown = p.showAuthors ?? names.length
  return names.length > shown ? `${names.slice(0, shown).join(', ')} and\u00a0${names.length - shown}\u00a0others` : names.join(', ')
}

/** A title as HTML, with short compounds such as "no-CoT" kept on one line. */
export const titleHtml = (title: string) =>
  title
    .replace(/[&<>]/g, c => `&#${c.charCodeAt(0)};`)
    .replace(/\S+/g, w => (/\w-\w/.test(w) && w.length <= 8 ? `<span class="keep">${w}</span>` : w))

export const visiblePosts = () => getCollection('posts', p => showDrafts || !p.data.draft)

/**
 * Everything we have done, newest first: the entries in data/publications.ts plus the posts hosted here.
 * A post that writes up a listed piece (its slug is that entry's `post`) doesn't get a second row.
 */
export async function allWork(): Promise<Publication[]> {
  const posts = await visiblePosts()
  const slugs = new Set(posts.map(p => p.id))
  const listed = publications.map(p => (p.post && !slugs.has(p.post) ? { ...p, post: undefined } : p))
  const own = posts
    .filter(p => !publications.some(q => q.post === p.id))
    .map((p): Publication => ({
      id: p.id, title: p.data.title, date: p.data.date, kind: p.data.kind, venue: p.data.venue, area: p.data.area, spotlight: p.data.spotlight,
      authors: p.data.authors, links: p.data.links, href: '', post: p.id, draft: p.data.draft,
    }))
  return [...own, ...listed].sort((a, b) => b.date.localeCompare(a.date))
}

export interface WorkLink { label: string; href: string }

/** The links of a piece, main one first. */
export function linksOf(p: Publication): WorkLink[] {
  const own: WorkLink[] = p.post ? [{ label: 'Interactive post', href: url(`/posts/${p.post}/`) }] : []
  const main: WorkLink[] = p.href ? [{ label: p.kind === 'Paper' ? 'Paper' : p.venue, href: p.href }] : []
  return [...own, ...main, ...(p.links ?? [])]
}

export function bibtex(p: Publication): string {
  const year = p.date.slice(0, 4)
  const names = authorsOf(p).map(a => a.name)
  const surname = names[0].split(' ').at(-1)!.toLowerCase()
  const word = p.title.toLowerCase().match(/[a-z]{4,}/g)?.find(w => !['does', 'should', 'with', 'about'].includes(w)) ?? ''
  const fields: [string, string | undefined][] = [
    ['title', `{${p.title}}`],
    ['author', names.join(' and ')],
    ['year', year],
    ['eprint', p.arxiv],
    ['archivePrefix', p.arxiv && 'arXiv'],
    ['howpublished', p.arxiv ? undefined : p.venue],
    ['note', p.arxiv && p.venue !== 'arXiv' ? p.venue : undefined],
    ['url', p.href],
  ]
  return `@misc{${surname}${year}${word},\n${fields.filter(([, v]) => v).map(([k, v]) => `  ${k} = {${v}}`).join(',\n')}\n}`
}
