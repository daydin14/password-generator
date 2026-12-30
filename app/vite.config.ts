import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vitest/config'
import { VitePWA } from 'vite-plugin-pwa'

const repositoryBase = '/password-generator/'

function redirectRootToBase(): Plugin {
  return {
    name: 'redirect-root-to-base',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/' || req.url === '') {
          res.writeHead(302, { Location: repositoryBase })
          res.end()
          return
        }
        next()
      })
    },
  }
}

export default defineConfig({
  base: repositoryBase,
  plugins: [react(), tailwindcss(), redirectRootToBase(), VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/apple-touch-icon.png'],
      manifest: {
        name: "Dave's Password Generator",
        short_name: 'Password Generator',
        description: 'Generate a cryptographically secure password and optionally split it into dash-separated groups.',
        theme_color: '#12141c',
        background_color: '#12141c',
        display: 'standalone',
        scope: '/password-generator/',
        start_url: '/password-generator/',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globIgnores: ['**/404.html'],
        navigateFallback: 'index.html',
      },
    })],
  server: {
    port: 5173,
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
})
