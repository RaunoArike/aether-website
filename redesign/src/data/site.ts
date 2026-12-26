// Site-wide copy. The first sentence of `about.intro` is still a placeholder.

export const github = 'https://github.com/Aether-AIS'

export const about = {
  intro: 'We produce public evidence that helps governance orgs and embedded evaluators, and do technical alignment research that grounds it. We are funded by Coefficient Giving.',
  statement:
    'Conversations about the future, about pacing, and about misalignment risk should happen outside of labs, and for that, the public needs much stronger external evidence than it currently has.',
}

/** Shown by search engines and in link previews. */
export const description = 'Public evidence that helps governance orgs and embedded evaluators, and technical alignment research that grounds it.'

export type AreaId = 'evidence' | 'technical'

/** The two focus areas. Every piece of work belongs to one of them. The colour of an area is `--<id>` in the layout. */
export interface Area {
  id: AreaId
  name: string
  /** For titles, filters and buttons. */
  short: string
  /** Address of the page with everything in this area: /research/<slug> */
  slug: string
}

export const areas: Area[] = [
  {
    id: 'evidence',
    name: 'Public evidence that helps governance orgs and/or embedded evaluators',
    short: 'Public evidence',
    slug: 'public-evidence',
  },
  {
    id: 'technical',
    name: 'Technical alignment research that grounds our public evidence work',
    short: 'Technical alignment',
    slug: 'technical-alignment',
  },
]

export const areaById = Object.fromEntries(areas.map(a => [a.id, a])) as Record<AreaId, Area>
