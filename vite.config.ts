import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
// @ts-ignore
import mkcert from 'vite-plugin-mkcert'

export default defineConfig({
  plugins: [
    react(),
    mkcert(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: {
        enabled: true,
      },
      manifest: {
        name: 'Appliances App',
        short_name: 'Appliances',
        start_url: '/WEB-2026-eappliances-frontend/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#ff6600',
        orientation: 'portrait-primary',
        icons: [
          {
            src: 'vite.svg',
            sizes: '192x192',
            type: 'image/svg+xml'
          }
        ]
      }
    })
  ],
  base: '/WEB-2026-eappliances-frontend/',
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        secure: false,
      },
      '/s3': {
        target: 'http://localhost:8333',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/s3/, ''),
        secure: false,
      },
    },
  },
})
