# Peoplespirit

A Next.js App Router website for Peoplespirit, with Home, About, Services, and Contact pages. The homepage uses Motion for section reveals, and Lenis provides smooth scrolling across the site.

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Check the production build

```bash
npm run lint
npm run build
npm run start
```

Visit the local production server at [http://localhost:3000](http://localhost:3000) and check the four routes and navigation.

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in Vercel. Use this repository as the root directory and keep the detected Next.js framework preset and default build settings.
3. Deploy, then check `/`, `/about`, `/services`, and `/contact` on the preview URL before promoting it to production.

The site currently requires no environment variables. Vercel detects Next.js without a `vercel.json` file. Update the business contact email and approved marketing copy in the source when those details change.
