import { casas, type Casa, type Zona } from '../data/casas'
export const dolares = (monto: number) => `USD ${monto.toLocaleString('es-AR')}`
export const precio = (casa: Casa) => dolares(casa.precio) + (casa.operacion === 'Alquiler' ? ' / mes' : '')
export const topesDePrecio: Record<Casa['operacion'], number[]> = {
  Venta: [300000, 400000, 500000],
  Alquiler: [1500, 2000, 3000],
}
/** Prioriza misma zona y operación, después cantidad de dormitorios. */
export function similares(casa: Casa, cantidad = 3): Casa[] {
  const distancia = (otra: Casa) =>
    (otra.zona === casa.zona ? 0 : 3) +
    (otra.operacion === casa.operacion ? 0 : 3) +
    Math.abs(otra.dormitorios - casa.dormitorios)
  return casas
    .filter(otra => otra.slug !== casa.slug)
    .sort((a, b) => distancia(a) - distancia(b))
    .slice(0, cantidad)
}
export const mapa = (zona: Zona) =>
  `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${zona}, Buenos Aires, Argentina`)}`
