import assert from 'node:assert/strict'
import { test } from 'node:test'
import { anchos, iniciar } from './entorno.mjs'
const { abrir } = iniciar()
const visibles = pagina => pagina.locator('#resultados .card:visible').count()
const buscar = pagina => pagina.click('#buscador button')
const consulta = pagina => new URL(pagina.url()).search
for (const ancho of anchos) {
  test(`busca, abre una casa y vuelve a los resultados en ${ancho} px`, async () => {
    const pagina = await abrir('/', { ancho })
    await pagina.selectOption('[name=op]', 'Alquiler')
    await pagina.selectOption('[name=zona]', 'Pilar')
    await buscar(pagina)
    assert.equal(await visibles(pagina), 1)
    assert.equal(consulta(pagina), '?op=Alquiler&zona=Pilar')
    await pagina.locator('#resultados .card:visible').click()
    await pagina.waitForURL('**/casas/del-bosque/')
    await pagina.click('#volver')
    await pagina.waitForURL('**/?op=Alquiler&zona=Pilar#propiedades')
    assert.equal(await visibles(pagina), 1)
    assert.deepEqual(pagina.errores, [])
  })
}
test('conserva la búsqueda con el botón Atrás', async () => {
  const pagina = await abrir('/?zona=Nordelta')
  await pagina.locator('#resultados .card:visible').first().click()
  await pagina.waitForURL('**/casas/**')
  await pagina.goBack()
  assert.equal(await visibles(pagina), 2)
})
test('filtra por precio y define la operación', async () => {
  const pagina = await abrir()
  await pagina.selectOption('[name=precio]', '2000')
  assert.equal(await pagina.locator('[name=op]').inputValue(), 'Alquiler')
  await buscar(pagina)
  assert.equal(await pagina.locator('#cantidad').textContent(), '2 casas con tus filtros')
  await pagina.click('.tabs button:nth-child(2)')
  assert.equal(await pagina.locator('[name=precio]').inputValue(), '', 'el tope de alquiler no se aplica a ventas')
  assert.equal(await visibles(pagina), 3)
})
test('ordena por precio y superficie', async () => {
  const pagina = await abrir('/?op=Venta')
  const primera = () => pagina.locator('#resultados .card:visible').first().getAttribute('href')
  await pagina.selectOption('[name=orden]', 'precio-asc')
  assert.equal(await primera(), '/casas/las-acacias/')
  await pagina.selectOption('[name=orden]', 'precio-desc')
  assert.equal(await primera(), '/casas/horizonte/')
  await pagina.selectOption('[name=orden]', 'metros-desc')
  assert.equal(await primera(), '/casas/horizonte/')
  await pagina.selectOption('[name=orden]', '')
  assert.equal(await primera(), '/casas/los-tilos/')
})
test('avisa cuando no hay resultados y permite limpiar los filtros', async () => {
  const pagina = await abrir('/?op=Alquiler&dorm=5')
  assert(await pagina.locator('#vacio').isVisible())
  assert.equal(await pagina.locator('#cantidad').textContent(), '0 casas con tus filtros')
  await pagina.click('#limpiar')
  assert.equal(await visibles(pagina), 6)
  assert.equal(consulta(pagina), '')
})
test('ignora filtros inválidos en la dirección', async () => {
  const pagina = await abrir('/?op=invalida&zona=%3Cscript%3E&dorm=5')
  assert.equal(await visibles(pagina), 1)
  assert.equal(consulta(pagina), '?dorm=5')
})
test('muestra todo el catálogo sin JavaScript', async () => {
  const pagina = await abrir('/', { javaScriptEnabled: false })
  assert.equal(await visibles(pagina), 6)
})
test('sigue funcionando con el almacenamiento bloqueado', async () => {
  const bloquear = pagina => pagina.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', { get() { throw new DOMException('bloqueado', 'SecurityError') } })
  })
  const pagina = await abrir('/?op=Venta', { preparar: bloquear })
  assert.equal(await visibles(pagina), 3)
  assert.deepEqual(pagina.errores, [])
})
