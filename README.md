# alikehel.dev

My personal website. Built with [TanStack Start](https://tanstack.com/start) and [Vite+](https://viteplus.dev), deployed on Cloudflare Workers.

## Development

```bash
pnpm install
pnpm dev
```

The dev server runs at https://alikehel.localhost through [portless](https://github.com/vercel-labs/portless). Run `PORTLESS=0 pnpm dev` to skip it.

Home page content lives in `src/data/resume.tsx`: each job, client, school and project there gets a card on the home page and its own page (`/work/ovarc`, `/freelance/talabatk`, `/education/udacity`, `/projects/disworse` and so on). The pages carry more detail than the resume, which keeps only the main points. Blog posts are MDX files in `content/blog/` (the file name is the URL slug) with `title`, `description` and `date` in the frontmatter; add `draft: true` to keep a post out of production. The `/uses` page is `content/uses.mdx`.

Some pages are also in Arabic, right to left, under `/ar`: the home page (`/ar`, text in `src/data/resume-ar.tsx`), the work with me page (`/ar/work-with-me`) and the contact page (`/ar/contact`). Arabic cards link to the English pages of each entry for now, and no page links to the Arabic ones yet; search engines find them through the `hreflang` links.

The work with me page (`/work-with-me`, `/ar/work-with-me`, text in `src/components/general/work-with-me.tsx`) is for clients: a button to start a project, the three kinds of work I do, then a client's project for each with a screenshot of its live site (`public/work-with-me`), how a project goes and what the client owns, and the button again at the end. The "Start a project" button on the home page opens it.

The contact page (`/contact`, `/ar/contact`) is a plain HTML form, so it needs no JavaScript. Besides the message, it asks what the visitor needs and for a rough budget, both optional. It posts to `/api/contact` (`src/routes/api.contact.ts`), which emails all of it to me through a Cloudflare `send_email` binding, then sends the visitor to a "sent" or "error" page. A hidden field catches bots, and the `CONTACT_RATE_LIMIT` binding allows a few messages a minute per visitor. Both bindings are in `wrangler.jsonc`. Locally, `pnpm dev` and `pnpm preview` don't send real email: the message is printed in the terminal and saved under `.wrangler/tmp/email`. The WhatsApp links on the contact and work with me pages show up once `contact.whatsapp` in `src/data/resume.tsx` has a number.

The Open Graph image, `public/og.jpg`, is rendered from `scripts/og.html` by `scripts/og.sh` (needs Google Chrome). Run it again after changing the hero text or the photo.

## Scripts

- `pnpm dev`: dev server
- `pnpm build`: production build
- `pnpm preview`: build and run the production worker locally
- `pnpm deploy`: build and deploy with wrangler
- `pnpm check`: format, lint, and type check
- `pnpm check:fix`: same, but fixes what it can

## Deployment

Pushing to `main` deploys through Cloudflare Workers Builds.

- Build command: `pnpm build`
- Deploy command: `pnpm exec wrangler deploy`

The contact form needs Email Routing on the alikehel.dev zone (Cloudflare dashboard: alikehel.dev, Email, Email Routing), with the address in `wrangler.jsonc` added and verified as a destination address. Until then the form shows its error page, which points to my email address.

Every page is prerendered at build time, and production loads no JavaScript bundle. The only scripts on a page are a small inline one that TanStack Router adds and the Cloudflare Web Analytics beacon, which Cloudflare injects at the edge. The contact pages add a few lines of their own, which show that the form is sending (see `contact.tsx`).
