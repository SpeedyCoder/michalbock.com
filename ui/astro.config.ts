import cloudflare from '@astrojs/cloudflare'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://michalbock.com',
  // The whole site is prerendered. The adapter only writes the build output that `cf deploy` reads, so turn off
  // everything that would add bindings to the Worker.
  adapter: cloudflare({ imageService: 'compile', prerenderEnvironment: 'node' }),
  session: false,
  // Emit posts.html rather than posts/index.html, so that Cloudflare serves /posts without redirecting to /posts/.
  build: { format: 'file' },
  trailingSlash: 'never',
  vite: {
    plugins: [tailwindcss()],
  },
})
