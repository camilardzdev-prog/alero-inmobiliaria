import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';
// La vista previa al compartir necesita direcciones absolutas.
// SITE_URL es el dominio definitivo; CF_PAGES_URL la define Cloudflare Pages al compilar.
const site = process.env.SITE_URL || process.env.CF_PAGES_URL || 'http://localhost:4321';
export default defineConfig({
  site,
  output: 'static',
  build: { inlineStylesheets: 'never' },
  vite: { plugins: [tailwind()], build: { assetsInlineLimit: 0 } },
});
