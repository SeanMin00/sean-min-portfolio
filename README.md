# Sean Min Portfolio

Data-first portfolio site for entry-level Data Analyst, Data Engineer, and Financial Analyst / FP&A recruiting.

## Stack

- Next.js App Router
- TypeScript
- Static content data modules
- Vercel-ready deployment

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deployment setup

Set `NEXT_PUBLIC_SITE_URL` in Vercel so metadata, sitemap, and robots use your real domain.

## Content structure

- Main profile and homepage sections: `src/data/portfolio.ts`
- Home page layout: `src/components/home-page.tsx`
- Role filter and project cards: `src/components/role-filter.tsx`
- Project detail template: `src/components/project-detail-page.tsx`

## How to add a new project

1. Add a new project object to `projects` in `src/data/portfolio.ts`.
2. Give it a unique `slug`.
3. Fill in the home-card fields and the detail-page fields.
4. The detail route will be generated automatically at `/projects/[slug]`.

## Links to update later

Search `TODO_LINK` in `src/data/portfolio.ts` and replace placeholder values when your live links are ready.
