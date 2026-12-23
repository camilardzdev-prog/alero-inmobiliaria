import { chromium } from 'playwright-core'
import { createServer } from 'node:http'
import { existsSync, readFileSync } from 'node:fs'
import { resolve, sep, extname } from 'node:path'
import assert from 'node:assert/strict'
// Servidor temporal que imita a Cloudflare Pages: cabeceras de dist/_headers y página 404 propia.
const headers = Object.fromEntries(readFileSync('dist/_headers', 'utf8').trim().split(/\r?\n/).slice(1)
  .map(l => [l.split(':')[0].trim(), l.slice(l.indexOf(':') + 1).trim()]))
const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }
const server = createServer((req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname
  let file = resolve('dist', '.' + path + (path.endsWith('/') ? 'index.html' : ''))
  let estado = 200
  if (!file.startsWith(resolve('dist') + sep) || !existsSync(file)) { file = resolve('dist/404.html'); estado = 404 }
  res.writeHead(estado, { ...headers, 'Content-Type': tipos[extname(file)] || 'application/octet-stream' })
  res.end(readFileSync(file))
})
await new Promise(listo => server.listen(0, '127.0.0.1', listo))
const base = 'http://127.0.0.1:' + server.address().port
const browser = await chromium.launch({ channel: 'chrome', headless: true })
async function abrir(width, opciones = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, ...opciones })
  const p = await context.newPage()
  p.setDefaultTimeout(6000)
  const errores = []
  p.on('pageerror', e => errores.push(e.message))
  p.on('console', m => { if (m.type() === 'error') errores.push(m.text()) })
  return { p, errores, visibles: () => p.locator('#propiedades .card:visible').count() }
}
const sinDesborde = p => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
async function recorrido(width) {
  const { p, errores, visibles } = await abrir(width)
  await p.goto(base)
  await p.evaluate(() => document.fonts.ready)
  assert(await sinDesborde(p), 'desborde en inicio')
  assert.match(await p.locator('h1').evaluate(e => getComputedStyle(e).fontFamily), /^"?Instrument Serif/)
  if (width === 1440) await p.screenshot({ path: 'vista.png' })
  await p.click('#carrusel-siguiente')
  assert.equal(await p.locator('.slide:visible').getAttribute('href'), '/casas/los-tilos/')
  assert.match(await p.locator('#carrusel-estado').textContent(), /^Casa 2 de 3: Casa Los Tilos/)
  // Filtros, dirección compartible y regreso desde la ficha
  await p.selectOption('[name=op]', 'Alquiler')
  await p.selectOption('[name=zona]', 'Pilar')
  await p.click('#buscador button')
  assert.equal(await visibles(), 1)
  assert.equal(new URL(p.url()).search, '?op=Alquiler&zona=Pilar')
  await p.locator('#propiedades .card:visible').click()
  await p.waitForURL('**/casas/del-bosque/')
  assert(await sinDesborde(p), 'desborde en ficha')
  await p.click('#volver')
  await p.waitForURL('**/?op=Alquiler&zona=Pilar#propiedades')
  assert.equal(await visibles(), 1)
  await p.goBack()
  await p.goBack()
  assert.equal(await visibles(), 1)
  await p.selectOption('[name=dorm]', '5')
  await p.click('#buscador button')
  assert(await p.locator('#vacio').isVisible())
  await p.click('#limpiar')
  assert.equal(await visibles(), 6)
  assert.equal(new URL(p.url()).search, '')
  await p.click('.tabs button:nth-child(2)')
  assert.equal(await visibles(), 3)
  await p.goto(base + '/?zona=Nordelta&dorm=5&op=invalida')
  assert.equal(await visibles(), 1)
  // Precio, orden y cantidad de resultados
  await p.goto(base)
  assert.equal(await p.locator('#cantidad').textContent(), '6 casas')
  await p.selectOption('[name=precio]', '2000')
  assert.equal(await p.locator('[name=op]').inputValue(), 'Alquiler', 'el precio define la operación')
  await p.click('#buscador button')
  assert.equal(await p.locator('#cantidad').textContent(), '2 casas con tus filtros')
  await p.selectOption('[name=orden]', 'precio-asc')
  assert.match(await p.locator('#resultados .card:visible h3').first().textContent(), /1\.450/)
  assert.equal(new URL(p.url()).search, '?op=Alquiler&precio=2000&orden=precio-asc')
  await p.click('.tabs button:nth-child(2)')
  assert.equal(await p.locator('[name=precio]').inputValue(), '', 'el tope de alquiler no se aplica a ventas')
  assert.equal(await visibles(), 3)
  await p.click('#preguntas summary')
  assert(await p.locator('#preguntas p').first().isVisible())
  if (width < 1024) {
    const menu = p.locator('header details')
    const abierto = () => menu.evaluate(e => e.open)
    await p.click('header summary')
    assert(await abierto())
    await p.keyboard.press('Escape')
    assert(!await abierto(), 'Escape cierra el menú')
    await p.click('header summary')
    await p.mouse.click(5, 400)
    assert(!await abierto(), 'tocar afuera cierra el menú')
  }
  await p.goto(base + '/proyecto/')
  assert(await sinDesborde(p), 'desborde en proyecto')
  assert.deepEqual(errores, [])
  return `recorrido ${width}`
}
async function fichas() {
  const { p, errores } = await abrir(1440)
  await p.goto(base)
  const enlaces = await p.locator('#propiedades .card').evaluateAll(l => l.map(a => a.getAttribute('href')))
  assert.equal(enlaces.length, 6)
  for (const enlace of enlaces) {
    await p.goto(base + enlace)
    assert.match(await p.locator('main .btn').first().getAttribute('href'), /^https:\/\/wa\.me\/\d*\?text=/)
    assert.equal(await p.locator('.datos dd').count(), 6)
    assert.equal(await p.locator('#similares .card').count(), 3)
    assert.equal(await p.locator(`#similares [href="${enlace}"]`).count(), 0)
    // Cada miniatura cambia la foto principal
    const vista = p.locator('#foto-principal')
    const inicial = await vista.getAttribute('src')
    assert.equal(await p.locator('.miniaturas button').count(), 3)
    await p.click('.miniaturas button:nth-child(2)')
    assert.notEqual(await vista.getAttribute('src'), inicial)
    assert.equal(await p.locator('.miniaturas [aria-pressed=true]').count(), 1)
    await vista.evaluate(img => img.decode())
    const imagen = new URL(await p.locator('meta[property="og:image"]').getAttribute('content'))
    assert(existsSync('dist' + imagen.pathname), 'falta la imagen para compartir')
  }
  assert.deepEqual(errores, [])
  return 'fichas y vista previa'
}
async function fotosAmpliadas() {
  const { p, errores } = await abrir(375, { hasTouch: true })
  await p.goto(base + '/casas/del-lago/')
  const visor = p.locator('#visor')
  const contador = p.locator('#visor-contador')
  await p.click('#ampliar')
  assert(await visor.isVisible())
  assert.equal(await contador.textContent(), 'Foto 1 de 3')
  await visor.locator('img').evaluate(img => img.decode())
  await p.click('#visor-siguiente')
  assert.equal(await contador.textContent(), 'Foto 2 de 3')
  await p.keyboard.press('ArrowLeft')
  await p.keyboard.press('ArrowLeft')
  assert.equal(await contador.textContent(), 'Foto 3 de 3')
  await visor.locator('img').evaluate(img => {
    const toque = x => new Touch({ identifier: 1, target: img, clientX: x, clientY: 300 })
    img.dispatchEvent(new TouchEvent('touchstart', { touches: [toque(300)], changedTouches: [toque(300)] }))
    img.dispatchEvent(new TouchEvent('touchend', { changedTouches: [toque(100)] }))
  })
  assert.equal(await contador.textContent(), 'Foto 1 de 3')
  await p.keyboard.press('Escape')
  assert(!await visor.isVisible())
  assert.equal(await p.evaluate(() => document.activeElement.id), 'ampliar')
  assert.deepEqual(errores, [])
  return 'fotos a pantalla completa'
}
async function contactoVisible(width) {
  const { p } = await abrir(width)
  await p.goto(base + '/casas/del-lago/')
  const barra = p.locator('#barra-contacto')
  await p.locator('#similares').scrollIntoViewIfNeeded()
  await barra.waitFor({ state: 'visible' })
  assert.match(await barra.textContent(), /USD 2\.600/)
  for (const enlace of await p.locator('header .btn, #contacto, #barra-contacto .btn').all()) {
    assert.match(decodeURIComponent(await enlace.getAttribute('href')), /Casa del Lago en Nordelta/)
  }
  await p.locator('#contacto').evaluate(e => e.scrollIntoView({ block: 'center' }))
  await barra.waitFor({ state: 'hidden' })
  return `contacto visible ${width}`
}
async function accesibilidad() {
  const { p } = await abrir(1440, { reducedMotion: 'reduce' })
  for (const ruta of ['/', '/casas/del-lago/', '/proyecto/']) {
    await p.goto(base + ruta)
    await p.keyboard.press('Tab')
    assert.equal(await p.evaluate(() => document.activeElement.className), 'saltar')
    await p.keyboard.press('Enter')
    assert.equal(await p.evaluate(() => document.activeElement.id), 'contenido')
    const chicos = await p.evaluate(() => [...document.querySelectorAll('a, button, select, summary')]
      .filter(e => e.checkVisibility() && e.getBoundingClientRect().height < 24).map(e => e.textContent.trim()))
    assert.deepEqual(chicos, [], `controles de menos de 24 px en ${ruta}`)
    assert.equal(await p.locator('nav:not([aria-label])').count(), 0)
  }
  await p.goto(base)
  assert.match(await p.locator('.card img').first().evaluate(e => getComputedStyle(e).transition), /none/)
  return 'accesibilidad'
}
async function noEncontrada() {
  const { p } = await abrir(375)
  const respuesta = await p.goto(base + '/casas/no-existe/')
  assert.equal(respuesta.status(), 404)
  assert(await p.locator('text=Error 404').isVisible())
  return 'página 404'
}
// Demora las fuentes a propósito: es el caso en que la portada se movía.
async function estabilidad(width) {
  const { p } = await abrir(width)
  await p.addInitScript(() => {
    window.salto = 0
    new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.salto += e.value })
      .observe({ type: 'layout-shift', buffered: true })
  })
  await p.route('**/*.woff2', async r => { await new Promise(s => setTimeout(s, 700)); await r.continue() })
  await p.goto(base, { waitUntil: 'networkidle' })
  const { salto, fotos } = await p.evaluate(() => ({
    salto: window.salto,
    fotos: performance.getEntriesByType('resource').filter(r => r.name.endsWith('.webp')).reduce((n, r) => n + r.encodedBodySize, 0),
  }))
  assert(salto < 0.05, `salto de portada ${salto} en ${width}`)
  assert(fotos < 600_000, `fotos ${fotos} bytes en ${width}`)
  return `estabilidad ${width}: salto ${salto.toFixed(3)}, fotos ${Math.round(fotos / 1000)} KB`
}
try {
  const resultados = await Promise.allSettled([
    recorrido(375), recorrido(820), recorrido(1440), fichas(), fotosAmpliadas(), contactoVisible(375), contactoVisible(1440), accesibilidad(), noEncontrada(), estabilidad(375), estabilidad(1440),
  ])
  for (const r of resultados) {
    if (r.status === 'fulfilled') console.log('Correcto:', r.value)
    else { console.error('Falla:', r.reason); process.exitCode = 1 }
  }
} finally { await browser.close(); server.close() }
