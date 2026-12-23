import { defineConfig } from 'astro/config'
import tailwind from '@tailwindcss/vite'
export default defineConfig({
  // La vista previa al compartir y el mapa del sitio necesitan la dirección completa.
  site: process.env.SITE_URL || 'http://localhost:4321',
  output: 'static',
  build: { inlineStylesheets: 'never' },
  vite: { plugins: [tailwind()], build: { assetsInlineLimit: 0 } },
})
