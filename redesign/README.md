# Aether website, redesign

The new site, for now at https://aether-ai-research.org/experimental/. The main page is still the Vite app in the folder above.

    npm install
    npm run dev      # http://localhost:4321, drafts of posts are visible
    npm run build    # what would be deployed, drafts of posts are left out
    npm run check    # types

Needs Node 22.23.4 or newer. The deploy uses 24.

## Where things are

- `src/data/site.ts`: the text of the home page and the two focus areas
- `src/data/publications.ts`, `src/data/people.ts`: past work, team, advisors
- `src/content/posts/<slug>/index.mdx`: one folder per post, with its figures and data next to it
- `src/layouts/Layout.astro`: header, footer, colours and type
- `src/components/`: the opening, the spotlights and their figures, the header of the inner pages, a row of past work
- `src/pages/research/[...area].astro`: the full lists, `/research` for everything and one page per focus area

## The idea behind the look

Kanizsa figures: a shape in the colour of the background, visible only where it covers something. The name on the home page is on such a sheet, so are the titles of the inner pages, and every spotlight has a figure of its own: a page with a sheet on it, or a triangle on discs. Two things keep it working:

- the sheet has exactly the colour of what is behind it (`--ground`)
- its edges cut through discs or lines, and never run along one

No red, and no rings or concentric circles in the figures: together they looked like a warning sign with an eye.

## Adding a publication

Add an entry to `src/data/publications.ts`. The lists, filters and "Cite" follow from it.

- `area` is the focus area it is listed under, and gives its tag that area's colour
- `kind` is what the tag says, "Paper" or "Blog post"
- `spotlight: true` shows it on the home page. There is room for four per area, newest first; take the flag off an older one when you add a new one.

## Adding a post

Make `src/content/posts/<slug>/index.mdx`; the fields at the top are described in `src/content.config.ts`. Markdown works as usual, and:

- `<mark>` highlights a phrase, `<aside>` is a side note
- a figure is a React component imported from the same folder: `<Explorer client:visible />`
- a post stays out of the built site until its header says `draft: false`

A draft is left out of the site, but this repository is public too. If the material of a post isn't public yet, list its folder in `.git/info/exclude`, so that it can't be committed by accident.

## How it is deployed

Every push to `main` builds the old site and this one (`.github/workflows/deploy.yml`) and puts this one in the folder `/experimental`. `SITE_BASE` holds the name of the folder, and every link to a page or file of the site itself goes through `url()` from `src/lib/url.ts`. As long as the site is in a folder, it asks search engines not to list it.

To make it the main page:

1. Copy `CNAME` (the domain) and `CL_flowchart.pdf` (no page links to it, so it is probably linked from elsewhere) from the old `public/` to this one. Don't copy the old `404.html`: this site has its own.
2. In the workflow, drop the steps for the old site and `SITE_BASE`, and upload `redesign/dist`.
