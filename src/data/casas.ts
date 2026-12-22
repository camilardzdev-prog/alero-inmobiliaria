export type Casa = {
  slug: string
  titulo: string
  zona: string
  operacion: 'Venta' | 'Alquiler'
  precio: number
  dormitorios: number
  banos: number
  metros: number
  foto: number
  descripcion: string
}
export const casas: Casa[] = [
  {slug:'los-tilos', titulo:'Casa Los Tilos', zona:'San Isidro', operacion:'Venta', precio:385000, dormitorios:4, banos:3, metros:280, foto:0, descripcion:'Casa familiar en una calle arbolada. El living se abre al jardín y la cocina tiene comedor diario. En planta alta, la suite principal cuenta con vestidor.'},
  {slug:'del-lago', titulo:'Casa del Lago', zona:'Nordelta', operacion:'Alquiler', precio:2600, dormitorios:3, banos:3, metros:240, foto:1, descripcion:'Ambientes de doble altura y ventanales hacia la pileta. La galería cubierta tiene parrilla y espacio para una mesa de ocho personas.'},
  {slug:'las-acacias', titulo:'Las Acacias', zona:'Pilar', operacion:'Venta', precio:298000, dormitorios:3, banos:2, metros:205, foto:2, descripcion:'Casa con jardín en un barrio tranquilo. Incluye un escritorio independiente, cocina integrada y cochera para dos autos.'},
  {slug:'del-bosque', titulo:'Casa del Bosque', zona:'Pilar', operacion:'Alquiler', precio:1900, dormitorios:4, banos:3, metros:255, foto:3, descripcion:'El patio arbolado rodea una galería con parrilla. Dos dormitorios dan al jardín y el estar de planta alta funciona como sala de juegos.'},
  {slug:'horizonte', titulo:'Villa Horizonte', zona:'Nordelta', operacion:'Venta', precio:490000, dormitorios:5, banos:4, metros:340, foto:4, descripcion:'Una casa amplia con terraza, pileta y solárium. La planta baja incluye un dormitorio con baño propio para recibir visitas.'},
  {slug:'la-calma', titulo:'La Calma', zona:'San Isidro', operacion:'Alquiler', precio:1450, dormitorios:2, banos:2, metros:150, foto:5, descripcion:'Casa luminosa con patio privado, cocina abierta y espacio de trabajo. Está a pocas cuadras de los comercios del barrio.'}
]
export const precio = (c: Casa) => 'USD ' + c.precio.toLocaleString('es-AR') + (c.operacion === 'Alquiler' ? ' / mes' : '')
// En la demo, WhatsApp abre el selector de destinatarios.
const telefono: string = ''
export function consulta(asunto = 'comprar o alquilar una casa') {
  if (telefono && !/^[1-9][0-9]{6,14}$/.test(telefono)) throw Error('Número de WhatsApp inválido')
  return 'https://wa.me/' + telefono + '?text=' + encodeURIComponent('Hola, Alero. Quisiera consultar por ' + asunto + '.')
}
