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
- `src/components/`: the opening, the spotlights and their figures, the header of the inner pages, a row of past work, the people
- `src/pages/research/[...area].astro`: the full lists, `/research` for everything and one page per focus area

## The idea behind the look

White paper, black ink and pieces of tinted film. A film can't be seen on the paper, but whatever ink it covers takes its colour, so you see a shape that isn't drawn: a sheet behind the name on the home page, a sheet on a page of text, a triangle on discs. That is a Kanizsa figure, like the logo. Blue is the colour of the site, green that of public evidence, violet that of technical alignment. A few things keep it working:

- the film blends with `mix-blend-mode: lighten`, which leaves only pure white alone, so everything under a film is `#fff` or ink. Inside an SVG the white has to be a `<rect>`, because Safari doesn't count a background
- the edges of a film cut through discs or lines, and never run along one
- a film never colours a title: the title lies on top and stays black
- the opening of the home page is the other way round: a black sheet on two blue discs

No red, and no rings or concentric circles in the figures: together they looked like a warning sign with an eye.

`public/preview.png` is the picture that shows up where a link to the site is shared.

## Adding a person

Put the photo into `src/assets/people/` and add an entry to `src/data/people.ts`. The order there is the order on the page. Then add a line to `src/lib/faces.ts` that says where in the photo the face is and how bright to print it, so that all faces have about the same size and tone. Without that line the whole photo shows, which also works.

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
