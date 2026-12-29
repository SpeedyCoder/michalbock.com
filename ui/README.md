# michalbock.com UI

Static [Astro](https://astro.build) site served by Cloudflare Workers static
assets. Astro is configured in `astro.config.ts` and the Worker in
`cloudflare.config.ts`.

Requires the Node.js version in `.nvmrc`.

| Command          | Description                                             |
| ---------------- | ------------------------------------------------------- |
| `npm run dev`    | Start the development server                            |
| `npm run build`  | Type-check and build into `.cloudflare/output`          |
| `npm run lint`   | Run Oxlint                                              |
| `npm run deploy` | Type-check, build and deploy to <https://michalbock.com> |

Merging to `master` deploys the site automatically through
[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/). To
deploy by hand, sign in once with `npx cf auth login`. Run
`npx cf deploy --dry-run` to validate a deploy without uploading anything.

Pages live in `src/pages` and share `src/layouts/Layout.astro`. Styling uses
Tailwind CSS, with theme colours defined in `src/styles/global.css`.

Blog posts are listed in `src/data/posts.ts`.
