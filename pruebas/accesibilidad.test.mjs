import assert from 'node:assert/strict'
import { test } from 'node:test'
import axe from 'axe-core'
import { iniciar } from './entorno.mjs'
const { abrir } = iniciar()
const normas = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']
const muestra = ['/', '/casas/del-lago/', '/proyecto/', '/no-existe/']
async function revisar(pagina, contexto) {
  await pagina.evaluate(axe.source)
  const fallas = await pagina.evaluate(async tags => {
    const { violations } = await window.axe.run(document, { runOnly: tags })
    return violations.map(({ id, nodes }) => `${id}: ${nodes.map(nodo => nodo.target.join(' ')).join(', ')}`)
  }, normas)
  assert.deepEqual(fallas, [], contexto)
}
for (const ruta of muestra) {
  test(`${ruta} cumple las reglas automáticas de WCAG 2.2 AA`, async () => {
    for (const ancho of [375, 1440]) await revisar(await abrir(ruta, { ancho }), `${ancho} px`)
  })
  test(`${ruta} se puede usar con teclado y no se corta a 320 px`, async () => {
    const pagina = await abrir(ruta, { ancho: 320 })
    await pagina.keyboard.press('Tab')
    assert.equal(await pagina.evaluate(() => document.activeElement.className), 'saltar')
    await pagina.keyboard.press('Enter')
    assert.equal(await pagina.evaluate(() => document.activeElement.id), 'contenido')
    const problemas = await pagina.evaluate(() => {
      // Espaciado de texto que pide el criterio 1.4.12
      const hoja = new CSSStyleSheet()
      hoja.replaceSync('* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important }')
      const desborde = () => document.documentElement.scrollWidth - innerWidth
      const normal = desborde()
      document.adoptedStyleSheets = [hoja]
      const chicos = [...document.querySelectorAll('a, button, select, summary')]
        .filter(control => control.checkVisibility() && control.getBoundingClientRect().height < 24)
      return { normal, espaciado: desborde(), chicos: chicos.map(control => control.textContent.trim()) }
    })
    assert.deepEqual(problemas, { normal: 0, espaciado: 0, chicos: [] })
  })
}
test('los estados abiertos también cumplen', async () => {
  const inicio = await abrir('/?op=Alquiler&dorm=5', { ancho: 375 })
  await inicio.click('header summary')
  await inicio.locator('#preguntas summary').first().click()
  await inicio.click('header summary')
  await revisar(inicio, 'menú, pregunta y búsqueda vacía')
  const ficha = await abrir('/casas/del-lago/', { ancho: 375 })
  await ficha.click('#ampliar')
  await revisar(ficha, 'visor de fotos')
})
test('la barra de contacto no tapa el elemento con foco', async () => {
  const pagina = await abrir('/casas/del-lago/', { ancho: 375, alto: 700 })
  for (let i = 0; i < 25; i++) {
    await pagina.keyboard.press('Tab')
    const tapado = await pagina.evaluate(() => {
      const foco = document.activeElement
      const barra = document.querySelector('#barra-contacto')
      if (foco === document.body || barra.hidden || barra.contains(foco)) return ''
      return foco.getBoundingClientRect().top >= barra.getBoundingClientRect().top ? foco.outerHTML.slice(0, 80) : ''
    })
    assert.equal(tapado, '')
  }
})
test('el menú se cierra con Escape y al tocar afuera', async () => {
  const pagina = await abrir('/', { ancho: 375 })
  const abierto = () => pagina.locator('header details').evaluate(menu => menu.open)
  await pagina.click('header summary')
  await pagina.keyboard.press('Escape')
  assert(!await abierto())
  assert.equal(await pagina.evaluate(() => document.activeElement.tagName), 'SUMMARY')
  await pagina.click('header summary')
  await pagina.mouse.click(5, 400)
  assert(!await abierto())
})
test('el carrusel anuncia la casa y respeta el movimiento reducido', async () => {
  const pagina = await abrir('/', { reducedMotion: 'reduce' })
  await pagina.click('#carrusel-siguiente')
  assert.equal(await pagina.locator('#carrusel-estado').textContent(), 'Casa 2 de 3: Casa Los Tilos, San Isidro')
  assert.match(await pagina.locator('.card img').first().evaluate(foto => getComputedStyle(foto).transition), /none/)
})
