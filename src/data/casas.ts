import type { ImageMetadata } from 'astro'
type Foto = { src: ImageMetadata; alt: string }
const archivos = import.meta.glob<{ default: ImageMetadata }>('../assets/casas/*.webp', { eager: true })
function foto(nombre: string, alt: string): Foto {
  const archivo = archivos[`../assets/casas/${nombre}.webp`]
  if (!archivo) throw new Error(`Falta la foto ${nombre}.webp`)
  return { src: archivo.default, alt }
}
export type Zona = 'San Isidro' | 'Nordelta' | 'Pilar'
export type Casa = {
  slug: string
  titulo: string
  zona: Zona
  operacion: 'Venta' | 'Alquiler'
  precio: number
  dormitorios: number
  banos: number
  /** Superficie cubierta en m² */
  metros: number
  /** Superficie del lote en m² */
  terreno: number
  cocheras: number
  /** Años desde la construcción */
  antiguedad: number
  /** La primera es la principal */
  fotos: Foto[]
  descripcion: string
  caracteristicas: string[]
}
export const zonas: Record<Zona, string> = {
  'San Isidro': 'Combina un casco histórico, calles arboladas y cercanía al río. El tren Mitre y la Panamericana la conectan con la Ciudad de Buenos Aires.',
  Nordelta: 'Es una urbanización del partido de Tigre organizada en barrios alrededor de lagos, con comercios y colegios dentro del mismo complejo.',
  Pilar: 'Reúne barrios residenciales con lotes amplios y mucho verde. La Panamericana es su principal acceso desde la Ciudad de Buenos Aires.',
}
export const casas: Casa[] = [
  {
    slug: 'los-tilos', titulo: 'Casa Los Tilos', zona: 'San Isidro', operacion: 'Venta', precio: 385000,
    dormitorios: 4, banos: 3, metros: 280, terreno: 520, cocheras: 2, antiguedad: 12,
    fotos: [
      foto('los-tilos-frente', 'Frente blanco de dos plantas con pileta'),
      foto('los-tilos-cocina', 'Cocina blanca con isla y mesada de mármol'),
      foto('los-tilos-dormitorio', 'Dormitorio principal con cortinas grises'),
    ],
    descripcion: 'Casa familiar en una calle arbolada. El living se abre al jardín y la cocina tiene comedor diario. En planta alta, la suite principal cuenta con vestidor.',
    caracteristicas: ['Pileta', 'Jardín', 'Cocina con comedor diario', 'Suite con vestidor', 'Terraza', 'Lavadero'],
  },
  {
    slug: 'del-lago', titulo: 'Casa del Lago', zona: 'Nordelta', operacion: 'Alquiler', precio: 2600,
    dormitorios: 3, banos: 3, metros: 240, terreno: 610, cocheras: 2, antiguedad: 6,
    fotos: [
      foto('del-lago-frente', 'Galería con techo de madera y ventanales frente a la pileta'),
      foto('del-lago-ventanales', 'Escalera y ventanales con vista a la terraza y la pileta'),
      foto('del-lago-living', 'Living con escalera de madera y sillones azules'),
    ],
    descripcion: 'Ambientes de doble altura y ventanales hacia la pileta. La galería cubierta tiene parrilla y espacio para una mesa de ocho personas.',
    caracteristicas: ['Pileta', 'Galería cubierta', 'Parrilla', 'Doble altura', 'Balcón', 'Ventanales al exterior'],
  },
  {
    slug: 'las-acacias', titulo: 'Las Acacias', zona: 'Pilar', operacion: 'Venta', precio: 298000,
    dormitorios: 3, banos: 2, metros: 205, terreno: 480, cocheras: 2, antiguedad: 8,
    fotos: [
      foto('las-acacias-frente', 'Frente moderno con revestimiento rojizo y jardín delantero'),
      foto('las-acacias-cocina', 'Cocina con muebles oscuros y estantes de madera'),
      foto('las-acacias-living', 'Living con sillón de cuero y plantas'),
    ],
    descripcion: 'Casa con jardín en un barrio tranquilo. Incluye un escritorio independiente, cocina integrada y cochera para dos autos.',
    caracteristicas: ['Jardín', 'Escritorio independiente', 'Cocina integrada', 'Cochera para dos autos', 'Lavadero'],
  },
  {
    slug: 'del-bosque', titulo: 'Casa del Bosque', zona: 'Pilar', operacion: 'Alquiler', precio: 1900,
    dormitorios: 4, banos: 3, metros: 255, terreno: 900, cocheras: 1, antiguedad: 15,
    fotos: [
      foto('del-bosque-frente', 'Casa iluminada al anochecer junto a un árbol de gran porte'),
      foto('del-bosque-comedor', 'Comedor abierto al patio con puertas corredizas'),
      foto('del-bosque-living', 'Living con sillón gris y mesa de madera'),
    ],
    descripcion: 'El patio arbolado rodea una galería con parrilla. Dos dormitorios dan al jardín y el estar de planta alta funciona como sala de juegos.',
    caracteristicas: ['Patio arbolado', 'Galería', 'Parrilla', 'Estar en planta alta', 'Dormitorios al jardín'],
  },
  {
    slug: 'horizonte', titulo: 'Villa Horizonte', zona: 'Nordelta', operacion: 'Venta', precio: 490000,
    dormitorios: 5, banos: 4, metros: 340, terreno: 780, cocheras: 3, antiguedad: 4,
    fotos: [
      foto('horizonte-frente', 'Casa blanca con terraza, pileta y reposeras'),
      foto('horizonte-living', 'Living en tonos claros con sillón esquinero'),
      foto('horizonte-bano', 'Baño con ducha vidriada y mesada clara'),
    ],
    descripcion: 'Una casa amplia con terraza, pileta y solárium. La planta baja incluye un dormitorio con baño propio para recibir visitas.',
    caracteristicas: ['Pileta', 'Solárium', 'Terraza', 'Dormitorio en suite para visitas', 'Jardín', 'Cochera para tres autos'],
  },
  {
    slug: 'la-calma', titulo: 'La Calma', zona: 'San Isidro', operacion: 'Alquiler', precio: 1450,
    dormitorios: 2, banos: 2, metros: 150, terreno: 240, cocheras: 1, antiguedad: 10,
    fotos: [
      foto('la-calma-living', 'Living luminoso con sillón gris y cocina abierta'),
      foto('la-calma-cocina', 'Cocina abierta con isla y banquetas de madera'),
      foto('la-calma-dormitorio', 'Dormitorio con salida al exterior'),
    ],
    descripcion: 'Casa luminosa con patio privado, cocina abierta y espacio de trabajo. Está a pocas cuadras de los comercios del barrio.',
    caracteristicas: ['Patio privado', 'Cocina abierta', 'Espacio de trabajo', 'Living con salida al exterior'],
  },
]
