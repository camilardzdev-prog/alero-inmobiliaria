import { guardarBusqueda } from './busqueda'
const form = document.querySelector<HTMLFormElement>('#buscador')!
const grilla = document.querySelector<HTMLElement>('#resultados')!
const tarjetas = [...grilla.querySelectorAll<HTMLElement>('.card')]
const pestanas = document.querySelectorAll<HTMLButtonElement>('.tabs button')
const limpiar = document.querySelector<HTMLButtonElement>('#limpiar')!
const vacio = document.querySelector<HTMLElement>('#vacio')!
const cantidad = document.querySelector<HTMLElement>('#cantidad')!
const campo = (nombre: string) => document.querySelector<HTMLSelectElement>(`select[name=${nombre}]`)!
const campos = {
  op: campo('op'),
  zona: campo('zona'),
  dorm: campo('dorm'),
  precio: campo('precio'),
  orden: campo('orden'),
}
const comparadores: Record<string, (a: HTMLElement, b: HTMLElement) => number> = {
  'precio-asc': (a, b) => Number(a.dataset.precio) - Number(b.dataset.precio),
  'precio-desc': (a, b) => Number(b.dataset.precio) - Number(a.dataset.precio),
  'metros-desc': (a, b) => Number(b.dataset.metros) - Number(a.dataset.metros),
}
/** Los topes de precio son distintos para venta y alquiler. */
const operacionDelPrecio = () => campos.precio.selectedOptions[0]?.dataset.op
function elegirOperacion(op: string) {
  campos.op.value = op
  if (campos.precio.value && operacionDelPrecio() !== op) campos.precio.value = ''
}
function elegirPrecio() {
  const op = operacionDelPrecio()
  if (op) campos.op.value = op
}
/** Los valores desconocidos de la URL se ignoran. */
function leerUrl() {
  const params = new URLSearchParams(location.search)
  for (const [nombre, select] of Object.entries(campos)) {
    const valor = params.get(nombre) ?? ''
    select.value = [...select.options].some(opcion => opcion.value === valor) ? valor : ''
  }
  elegirPrecio()
}
function guardarUrl() {
  const params = new URLSearchParams(location.search)
  for (const [nombre, select] of Object.entries(campos)) {
    if (select.value) params.set(nombre, select.value)
    else params.delete(nombre)
  }
  const consulta = params.size ? `?${params}` : ''
  history.replaceState(history.state, '', location.pathname + consulta + location.hash)
  guardarBusqueda(consulta)
}
function coincide({ dataset }: HTMLElement) {
  const { op, zona, dorm, precio } = campos
  return (
    (!op.value || op.value === dataset.op) &&
    (!zona.value || zona.value === dataset.zona) &&
    (!dorm.value || Number(dataset.dorm) >= Number(dorm.value)) &&
    (!precio.value || Number(dataset.precio) <= Number(precio.value))
  )
}
function actualizar() {
  const { op, zona, dorm, precio, orden } = campos
  const comparar = comparadores[orden.value]
  grilla.append(...(comparar ? tarjetas.toSorted(comparar) : tarjetas))
  tarjetas.forEach(tarjeta => { tarjeta.hidden = !coincide(tarjeta) })
  const visibles = tarjetas.filter(tarjeta => !tarjeta.hidden).length
  const hayFiltros = [op, zona, dorm, precio].some(select => select.value)
  cantidad.textContent = `${visibles} ${visibles === 1 ? 'casa' : 'casas'}${hayFiltros ? ' con tus filtros' : ''}`
  vacio.hidden = visibles > 0
  limpiar.hidden = !hayFiltros
  pestanas.forEach(pestana => pestana.setAttribute('aria-pressed', String(pestana.value === op.value)))
  guardarUrl()
}
form.addEventListener('submit', evento => {
  evento.preventDefault()
  actualizar()
  document.querySelector('#propiedades')!.scrollIntoView()
})
campos.op.addEventListener('change', () => elegirOperacion(campos.op.value))
campos.precio.addEventListener('change', elegirPrecio)
campos.orden.addEventListener('change', actualizar)
pestanas.forEach(pestana => pestana.addEventListener('click', () => {
  elegirOperacion(pestana.value)
  actualizar()
}))
limpiar.addEventListener('click', () => {
  form.reset()
  actualizar()
  // El botón se oculta: el foco pasa al primer filtro para no perderse.
  campos.op.focus({ preventScroll: true })
})
// Al volver con Atrás, el navegador puede restaurar la página sin recargarla.
window.addEventListener('pageshow', () => {
  leerUrl()
  actualizar()
})
