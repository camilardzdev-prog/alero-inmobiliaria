import { defineConfig } from 'astro/config'
import tailwind from '@tailwindcss/vite'
export default defineConfig({
  // La vista previa al compartir y el mapa del sitio necesitan la dirección completa.
  site: process.env.SITE_URL || 'https://alero-inmobiliaria.camilardzdev.workers.dev',
  output: 'static',
  build: { inlineStylesheets: 'never' },
  vite: { plugins: [tailwind()], build: { assetsInlineLimit: 0 } },
})
