import type { APIRoute } from 'astro'
import { indexable } from '../utils/sitio'
// No se bloquea el rastreo: los buscadores tienen que poder leer la etiqueta noindex.
export const GET: APIRoute = ({ site }) => {
  const lineas = ['User-agent: *', 'Allow: /']
  if (indexable) lineas.push(`Sitemap: ${new URL('/sitemap.xml', site).href}`)
  return new Response(`${lineas.join('\n')}\n`)
}
