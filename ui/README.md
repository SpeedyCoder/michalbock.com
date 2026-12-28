# michalbock.com UI

React single-page app built with Vite and served by Cloudflare Workers static
assets. The Worker is configured in `cloudflare.config.ts`.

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

Styling uses Tailwind CSS with [shadcn/ui](https://ui.shadcn.com) components in
`src/components/ui`. Theme colours are defined in `src/index.css`.

Blog posts are listed in `src/components/Posts/posts.ts`.
