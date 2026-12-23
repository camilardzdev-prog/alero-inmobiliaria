import './galeria'
import { leerBusqueda } from './busqueda'
const volver = document.querySelector<HTMLAnchorElement>('#volver')!
const contacto = document.querySelector<HTMLElement>('#contacto')!
const barra = document.querySelector<HTMLElement>('#barra-contacto')!
const busqueda = leerBusqueda()
if (busqueda) {
  volver.href = `/${busqueda}#propiedades`
  volver.querySelector('span')!.textContent = 'Volver a los resultados'
}
// La barra aparece cuando el botón principal no se ve completo.
new IntersectionObserver(([entrada]) => {
  barra.hidden = entrada!.intersectionRatio === 1
}, { threshold: 1 }).observe(contacto)
