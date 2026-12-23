import type { Casa } from '../data/casas'
import { casas } from '../data/casas'
const contexto = 'https://schema.org'
const autor = { '@type': 'Organization', name: 'Aemi Code' }
const enlace = (casa: Casa, sitio: URL) => new URL(`/casas/${casa.slug}/`, sitio).href
export function datosDelInicio(sitio: URL) {
  return [
    {
      '@context': contexto,
      '@type': 'WebSite',
      name: 'Alero Inmobiliaria',
      description: 'Simulación de un sitio inmobiliario para Zona Norte, Buenos Aires.',
      url: sitio.href,
      inLanguage: 'es-AR',
      creator: autor,
    },
    {
      '@context': contexto,
      '@type': 'ItemList',
      name: 'Propiedades de muestra',
      itemListElement: casas.map((casa, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: casa.titulo,
        url: enlace(casa, sitio),
      })),
    },
  ]
}
export function datosDeCasa(casa: Casa, sitio: URL, imagenes: string[]) {
  const alquiler = casa.operacion === 'Alquiler'
  const monto = { price: casa.precio, priceCurrency: 'USD' }
  return [
    {
      '@context': contexto,
      '@type': 'RealEstateListing',
      name: `${casa.titulo} en ${casa.zona}`,
      description: `${casa.descripcion} Propiedad ficticia de demostración.`,
      url: enlace(casa, sitio),
      image: imagenes.map(imagen => new URL(imagen, sitio).href),
      inLanguage: 'es-AR',
      offers: {
        '@type': 'Offer',
        ...monto,
        businessFunction: `http://purl.org/goodrelations/v1#${alquiler ? 'LeaseOut' : 'Sell'}`,
        ...(alquiler && {
          priceSpecification: { '@type': 'UnitPriceSpecification', ...monto, unitCode: 'MON' },
        }),
      },
      mainEntity: {
        '@type': 'SingleFamilyResidence',
        name: casa.titulo,
        numberOfBedrooms: casa.dormitorios,
        numberOfBathroomsTotal: casa.banos,
        floorSize: { '@type': 'QuantitativeValue', value: casa.metros, unitCode: 'MTK' },
        address: {
          '@type': 'PostalAddress',
          addressLocality: casa.zona,
          addressRegion: 'Buenos Aires',
          addressCountry: 'AR',
        },
        amenityFeature: casa.caracteristicas.map(name => ({
          '@type': 'LocationFeatureSpecification',
          name,
          value: true,
        })),
      },
    },
    {
      '@context': contexto,
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Propiedades', item: sitio.href },
        { '@type': 'ListItem', position: 2, name: casa.titulo, item: enlace(casa, sitio) },
      ],
    },
  ]
}
export function datosDelProyecto(sitio: URL) {
  return [
    {
      '@context': contexto,
      '@type': 'CreativeWork',
      name: 'Alero Inmobiliaria',
      description: 'Proyecto conceptual de diseño y desarrollo front-end. La inmobiliaria es ficticia.',
      url: new URL('/proyecto/', sitio).href,
      inLanguage: 'es-AR',
      creator: autor,
    },
  ]
}
