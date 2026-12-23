import assert from 'node:assert/strict'
import { test } from 'node:test'
import { casas, iniciar } from './entorno.mjs'
const { abrir } = iniciar()
for (const casa of casas) {
  test(`la ficha ${casa} está completa`, async () => {
    const pagina = await abrir(`/casas/${casa}/`)
    assert.equal(await pagina.locator('.datos dd').count(), 6)
    assert.equal(await pagina.locator('.miniaturas button').count(), 3)
    assert.equal(await pagina.locator('#similares .card').count(), 3)
    assert.equal(await pagina.locator(`#similares [href="/casas/${casa}/"]`).count(), 0)
    const nombre = await pagina.locator('h1').textContent()
    for (const enlace of await pagina.locator('a[href^="https://wa.me/"]').all()) {
      assert(decodeURIComponent(await enlace.getAttribute('href')).includes(nombre), 'el mensaje nombra la casa')
    }
    const principal = pagina.locator('#foto-principal')
    const inicial = await principal.getAttribute('src')
    await pagina.click('.miniaturas button:nth-child(2)')
    assert.notEqual(await principal.getAttribute('src'), inicial)
    await principal.evaluate(imagen => imagen.decode())
    assert.deepEqual(pagina.errores, [])
  })
}
test('amplía las fotos con botones, teclado y gestos', async () => {
  const pagina = await abrir('/casas/del-lago/', { ancho: 375, hasTouch: true })
  const visor = pagina.locator('#visor')
  const posicion = () => pagina.locator('#visor-contador').textContent()
  await pagina.click('#ampliar')
  assert.equal(await posicion(), 'Foto 1 de 3')
  await visor.locator('img').evaluate(imagen => imagen.decode())
  await pagina.click('#visor-siguiente')
  assert.equal(await posicion(), 'Foto 2 de 3')
  await pagina.keyboard.press('ArrowLeft')
  await pagina.keyboard.press('ArrowLeft')
  assert.equal(await posicion(), 'Foto 3 de 3')
  await visor.locator('img').evaluate(imagen => {
    const toque = x => new Touch({ identifier: 1, target: imagen, clientX: x, clientY: 300 })
    imagen.dispatchEvent(new TouchEvent('touchstart', { touches: [toque(300)], changedTouches: [toque(300)] }))
    imagen.dispatchEvent(new TouchEvent('touchend', { changedTouches: [toque(100)] }))
  })
  assert.equal(await posicion(), 'Foto 1 de 3')
  await pagina.keyboard.press('Escape')
  assert(!await visor.isVisible())
  assert.equal(await pagina.evaluate(() => document.activeElement.id), 'ampliar')
})
for (const ancho of [375, 1440]) {
  test(`muestra la barra de contacto al bajar en ${ancho} px`, async () => {
    const pagina = await abrir('/casas/del-lago/', { ancho })
    const barra = pagina.locator('#barra-contacto')
    await pagina.locator('#similares').scrollIntoViewIfNeeded()
    await barra.waitFor({ state: 'visible' })
    assert.match(await barra.textContent(), /USD 2\.600/)
    await pagina.locator('#contacto').evaluate(boton => boton.scrollIntoView({ block: 'center' }))
    await barra.waitFor({ state: 'hidden' })
  })
}
