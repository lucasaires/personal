# Lucas Aires — Portfolio

Personal portfolio built with Next.js App Router, React, TypeScript, and Tailwind CSS 4.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Portuguese is served from the root routes and English from `/en`.

## Validate

```bash
npm run lint
npm run build
```

## SEO deployment setting

Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin before deployment. It is used to produce absolute sitemap URLs and the sitemap reference in `robots.txt`; no production domain is hard-coded in the repository.

## Content notes

Portfolio content and PT-BR/EN translations live in `components/site/content.ts`. The Meu São João project is intentionally omitted while it is in development. Project descriptions are limited to confirmed information; public repository and demo links can be added when verified.
