# Portfolio

Static portfolio site built with Next.js (App Router, static export) and TypeScript.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000, drafts are visible
npm run build      # static site in ./out
npm run preview    # serves ./out on http://localhost:4173
```

## Where content lives

| What | File |
|---|---|
| Name, photo, hero, strengths, results, contact links | `src/data/portfolio.json` → `profile` |
| Projects, experience, skills, education, certificates | `src/data/portfolio.json` |
| Long project write-ups | `content/projects/*.md` |
| Domain, page title, description | `src/data/portfolio.json` → `site` |

You never need to edit a component to change content.

## Reorder things

Every project, experience entry, skill group, skill, strength, certificate and education entry has a numeric `order`. Lower numbers come first. Items without `order` go to the bottom, in the order they appear in the file.

```json
{ "slug": "workradar", "order": 1 }
```

Leave gaps (10, 20, 30) if you expect to insert items often.

## Add a project

1. Copy `content/projects/_TEMPLATE.md` to `content/projects/my-project.md` and write it.
2. Add an entry to `projects` in `src/data/portfolio.json`:

```json
{
  "slug": "my-project",
  "title": "My project",
  "period": "2026",
  "category": "AI product",
  "status": "Live",
  "summary": "One or two sentences: the user, the problem, what you did.",
  "details": "my-project.md",
  "metric": { "value": "40%", "label": "what improved" },
  "skills": ["User Research", "PRD"],
  "links": [
    { "label": "Open prototype", "url": "https://..." },
    { "label": "View deck", "url": "https://..." }
  ],
  "icon": "rocket",
  "image": null,
  "featured": false,
  "published": true,
  "order": 10
}
```

The page `/projects/my-project/`, its metadata, the sitemap entry and the category tab are created automatically.

Field notes:

- `slug` is the URL. Use lowercase words and hyphens, and keep it unique.
- `category` drives the filter tabs. Reuse a name to group projects.
- `metric` is optional. Label targets as targets, not results.
- `links` with an empty `url` are hidden.
- `featured: true` gives a larger tile, and the first three featured projects are listed in the hero.
- `published: false` marks a draft. Drafts show in `npm run dev` and are left out of `npm run build`.
- `image` is optional: put the file in `public/images/` and use `{ "src": "/images/x.png", "alt": "What the image shows" }`.
- `icon` must be a name listed in `src/components/Icon.tsx`.

`details` accepts three forms: a `.md` file name from `content/projects/`, a Markdown string, or a list of bullet strings. Experience entries use the same field.

### PPT and deck links

Upload the deck to Google Slides, Drive or similar, set sharing to "anyone with the link can view", and paste the URL into `links`. Check that the deck has no confidential or personal data first.

## Drafts waiting for you

`clinic-ai`, `approvals-assistant` and `iic-performance-platform` are drafts written from your public GitHub READMEs. Check each, replace the `TODO` under "My role", then set `"published": true`.

## Set your domain

Canonical URLs, social cards and the sitemap use `site.url`. Set it in `src/data/portfolio.json`, or set a `SITE_URL` environment variable on your host. While it still says `your-domain.example`, a Vercel build falls back to the Vercel production domain. **Cloudflare Pages has no fallback, so set it there.**

## Deploy

Push this folder to a GitHub repository first.

**Vercel:** Add New → Project → import the repository. Vercel detects Next.js; keep the defaults. Add `SITE_URL` under Environment Variables if you use a custom domain.

**Cloudflare Pages:** Workers & Pages → Create → Pages → Connect to Git, then:

- Build command: `npm run build`
- Build output directory: `out`
- Environment variables: `SITE_URL=https://your-real-domain`, and `NODE_VERSION=22`

## Check after deploying

- `/sitemap.xml` and `/robots.txt` show your real domain.
- Paste the URL into LinkedIn's Post Inspector to check the social card.
