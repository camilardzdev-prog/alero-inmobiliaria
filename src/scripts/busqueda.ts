// Última búsqueda del catálogo, para volver a los mismos resultados desde una ficha.
const CLAVE = 'alero:busqueda'
// El almacenamiento puede estar bloqueado por el navegador: la búsqueda sigue funcionando sin él.
export function guardarBusqueda(consulta: string) {
  try { sessionStorage.setItem(CLAVE, consulta) } catch {}
}
export function leerBusqueda(): string {
  try { return sessionStorage.getItem(CLAVE) ?? '' } catch { return '' }
}
