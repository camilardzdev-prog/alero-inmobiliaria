const DISTANCIA_MINIMA = 50
const principal = document.querySelector<HTMLImageElement>('#foto-principal')!
const ampliar = document.querySelector<HTMLButtonElement>('#ampliar')!
const visor = document.querySelector<HTMLDialogElement>('#visor')!
const ampliada = visor.querySelector('img')!
const contador = visor.querySelector<HTMLElement>('#visor-contador')!
const miniaturas = [...document.querySelectorAll<HTMLButtonElement>('.miniaturas button')]
let actual = 0
function copiarFoto(destino: HTMLImageElement, { dataset }: HTMLElement) {
  destino.srcset = dataset.srcset!
  destino.src = dataset.src!
  destino.alt = dataset.alt!
}
function mostrar(indice: number) {
  actual = (indice + miniaturas.length) % miniaturas.length
  const elegida = miniaturas[actual]!
  copiarFoto(principal, elegida)
  // La versión ampliada solo se descarga con el visor abierto.
  if (visor.open) copiarFoto(ampliada, elegida)
  contador.textContent = `Foto ${actual + 1} de ${miniaturas.length}`
  miniaturas.forEach((miniatura, i) => miniatura.setAttribute('aria-pressed', String(i === actual)))
}
/** Devuelve si el último gesto fue un deslizamiento, para no tomarlo como un toque. */
function deslizar(zona: HTMLElement) {
  let inicio: Touch | undefined
  let deslizo = false
  zona.addEventListener('touchstart', evento => {
    deslizo = false
    inicio = evento.touches.length === 1 ? evento.touches[0] : undefined
  }, { passive: true })
  zona.addEventListener('touchend', evento => {
    const fin = evento.changedTouches[0]
    if (!inicio || !fin) return
    const x = fin.clientX - inicio.clientX
    const y = fin.clientY - inicio.clientY
    inicio = undefined
    if (Math.abs(x) < DISTANCIA_MINIMA || Math.abs(x) < Math.abs(y)) return
    deslizo = true
    mostrar(actual + (x < 0 ? 1 : -1))
  })
  return () => deslizo
}
miniaturas.forEach((miniatura, i) => miniatura.addEventListener('click', () => mostrar(i)))
const deslizoPrincipal = deslizar(ampliar)
deslizar(ampliada)
ampliar.addEventListener('click', () => {
  if (deslizoPrincipal()) return
  visor.showModal()
  mostrar(actual)
})
visor.querySelector('#visor-cerrar')!.addEventListener('click', () => visor.close())
visor.querySelector('#visor-anterior')!.addEventListener('click', () => mostrar(actual - 1))
visor.querySelector('#visor-siguiente')!.addEventListener('click', () => mostrar(actual + 1))
visor.addEventListener('click', evento => {
  if (evento.target === visor) visor.close()
})
visor.addEventListener('keydown', evento => {
  if (evento.key === 'ArrowLeft') mostrar(actual - 1)
  if (evento.key === 'ArrowRight') mostrar(actual + 1)
})
