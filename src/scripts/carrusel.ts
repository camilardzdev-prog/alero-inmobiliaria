const slides = document.querySelectorAll<HTMLElement>('.slide')
const estado = document.querySelector<HTMLElement>('#carrusel-estado')!
let activa = 0
function mover(paso: number) {
  slides[activa]!.hidden = true
  activa = (activa + paso + slides.length) % slides.length
  const slide = slides[activa]!
  slide.hidden = false
  estado.textContent = `Casa ${activa + 1} de ${slides.length}: ${slide.dataset.nombre}`
}
document.querySelector('#carrusel-anterior')!.addEventListener('click', () => mover(-1))
document.querySelector('#carrusel-siguiente')!.addEventListener('click', () => mover(1))
