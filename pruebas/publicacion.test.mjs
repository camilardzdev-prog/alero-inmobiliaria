import assert from 'node:assert/strict'
import { test } from 'node:test'
import { anchos, existe, iniciar, leer, rutas } from './entorno.mjs'
const { abrir } = iniciar()
test('cada página tiene título, descripción y vista previa propios', async () => {
  const vistos = new Set()
  for (const ruta of rutas) {
    const pagina = await abrir(ruta)
    const datos = await pagina.evaluate(() => {
      const meta = nombre => document.querySelector(`meta[name="${nombre}"], meta[property="${nombre}"]`)?.content
      return {
        titulo: document.title,
        descripcion: meta('description'),
        imagen: meta('og:image'),
        canonica: document.querySelector('link[rel=canonical]').href,
        encabezados: document.querySelectorAll('h1').length,
        estructurados: [...document.querySelectorAll('script[type="application/ld+json"]')].map(s => JSON.parse(s.textContent)),
      }
    })
    assert(!vistos.has(datos.titulo), `título repetido: ${datos.titulo}`)
    vistos.add(datos.titulo)
    assert(datos.descripcion.length >= 50 && datos.descripcion.length <= 170, `descripción de ${ruta}`)
    assert.equal(new URL(datos.canonica).pathname, ruta)
    assert.equal(datos.encabezados, 1)
    assert(existe(new URL(datos.imagen).pathname), 'falta la imagen para compartir')
    assert(datos.estructurados.length > 0, 'faltan datos estructurados')
    if (ruta.startsWith('/casas/')) {
      const [casa] = datos.estructurados
      assert.equal(casa['@type'], 'RealEstateListing')
      assert.match(casa.description, /ficticia/)
      for (const imagen of casa.image) assert(existe(new URL(imagen).pathname), `falta ${imagen}`)
    }
    assert.deepEqual(pagina.errores, [])
  }
})
test('el mapa del sitio incluye todas las páginas', () => {
  const publicadas = [...leer('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname)
  assert.deepEqual(publicadas, rutas)
  assert.match(leer('robots.txt'), /^Allow: \/$/m)
})
test('la demo no se ofrece a los buscadores salvo que se active', async () => {
  const esperado = process.env.INDEXAR === 'true' ? 'index,follow' : 'noindex,nofollow'
  const robots = async ruta => (await abrir(ruta)).locator('meta[name=robots]').getAttribute('content')
  assert.equal(await robots('/'), esperado)
  assert.equal(await robots('/no-existe/'), 'noindex,nofollow')
})
test('las cabeceras de seguridad están activas', async () => {
  const pagina = await abrir()
  const cabeceras = pagina.respuesta.headers()
  assert.match(cabeceras['content-security-policy'], /default-src 'none'/)
  assert.doesNotMatch(cabeceras['content-security-policy'], /unsafe/)
  assert.equal(cabeceras['x-content-type-options'], 'nosniff')
  assert.equal(cabeceras['x-frame-options'], 'DENY')
  assert.match(cabeceras['strict-transport-security'], /max-age=\d+/)
})
test('una dirección inexistente responde 404', async () => {
  const pagina = await abrir('/casas/no-existe/')
  assert.equal(pagina.respuesta.status(), 404)
  assert(await pagina.locator('text=Error 404').isVisible())
})
test('los enlaces internos existen', async () => {
  const enlaces = new Set()
  for (const ruta of rutas) {
    const pagina = await abrir(ruta)
    const propios = await pagina.locator('a[href^="/"], a[href^="#"]').evaluateAll(lista => lista.map(a => a.href))
    propios.forEach(enlace => enlaces.add(enlace))
  }
  for (const enlace of enlaces) {
    const { pathname, hash } = new URL(enlace)
    const archivo = `${pathname}index.html`
    assert(existe(archivo), `no existe ${pathname}`)
    if (hash) assert(leer(`.${archivo}`).includes(`id="${hash.slice(1)}"`), `no existe ${pathname}${hash}`)
  }
})
for (const ancho of anchos) {
  // Las fuentes se demoran a propósito: es el caso en que la portada se movía.
  test(`la portada carga liviana y sin saltos en ${ancho} px`, async () => {
    const preparar = async pagina => {
      await pagina.addInitScript(() => {
        window.salto = 0
        new PerformanceObserver(lista => {
          for (const cambio of lista.getEntries()) if (!cambio.hadRecentInput) window.salto += cambio.value
        }).observe({ type: 'layout-shift', buffered: true })
      })
      await pagina.route('**/*.woff2', async pedido => {
        await new Promise(listo => setTimeout(listo, 700))
        await pedido.continue()
      })
    }
    const pagina = await abrir('/', { ancho, preparar })
    await pagina.waitForLoadState('networkidle')
    const { salto, fotos, tipografia } = await pagina.evaluate(() => ({
      salto: window.salto,
      fotos: performance.getEntriesByType('resource').filter(r => r.name.endsWith('.webp')).reduce((n, r) => n + r.encodedBodySize, 0),
      tipografia: getComputedStyle(document.querySelector('h1')).fontFamily,
    }))
    assert(salto < 0.05, `salto de ${salto}`)
    assert(fotos < 400_000, `fotos: ${fotos} bytes`)
    assert.match(tipografia, /^"?Instrument Serif/)
  })
}
