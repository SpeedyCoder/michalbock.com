import { defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'michalbock-com',
    compatibilityDate: '2026-12-17',
    domains: ['michalbock.com'],
    assets: {
      notFoundHandling: '404-page',
    },
    observability: {
      enabled: true,
    },
  },
})
