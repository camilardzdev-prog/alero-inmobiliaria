# Alero Inmobiliaria

Alero es el sitio de una inmobiliaria de la Zona Norte de Buenos Aires. Permite buscar casas en venta o alquiler, ver los detalles de cada una y consultar por WhatsApp.

> **Es una simulación.** La inmobiliaria no existe. Las propiedades, los precios y las opiniones son inventados, y ninguna casa está en venta ni en alquiler. Lo hice como proyecto de portfolio, no para un cliente.

**[Ver la demo](https://alero-inmobiliaria.camilardzdev.workers.dev)** · Diseño y desarrollo: **Aemi Code**

## En computadora

![Inicio de Alero en una computadora, con el buscador sobre la foto principal](docs/computadora-inicio.webp)

![Ficha de Casa del Lago en una computadora, con la galería de fotos](docs/computadora-ficha.webp)

## En celular

| Inicio | Ficha de una casa |
| --- | --- |
| ![Inicio de Alero en un celular](docs/celular-inicio.webp) | ![Ficha de Casa del Lago en un celular](docs/celular-ficha.webp) |

## Qué se puede hacer

- Filtrar por operación, zona, dormitorios y precio, y ordenar los resultados.
- Compartir una búsqueda: los filtros quedan guardados en la dirección.
- Ver las fotos a pantalla completa y pasarlas con el dedo o el teclado.
- Consultar por WhatsApp con un mensaje que ya nombra la casa.
- Ver propiedades parecidas y volver a los resultados sin perder la búsqueda.

## Por qué está hecho así

Quien busca casa quiere comparar rápido la zona, el precio y el tamaño. Por eso el buscador está en la portada y cada ficha muestra esos datos antes de pedir un contacto.

El sitio es estático: no tiene base de datos ni guarda información personal. Tampoco tiene un panel de carga, así que las casas se editan en un archivo.

Las fotos se preparan en varios tamaños. Al abrir la portada se descargan unos 200 KB de imágenes en celular y 330 KB en computadora. Antes de ese cambio, las seis fotos sumaban 1,6 MB.

## Cómo está organizado

Está hecho con Astro, TypeScript y Tailwind CSS. Las pruebas usan Playwright y axe.

| Carpeta | Qué contiene |
| --- | --- |
| `src/pages` | Inicio, fichas, caso del proyecto y página 404 |
| `src/components` | Buscador, carrusel, tarjeta y galería |
| `src/scripts` | Comportamiento de cada parte del sitio |
| `src/data` | Propiedades, zonas y textos |
| `src/utils` | Precios, casas similares, mapa, WhatsApp y datos para buscadores |
| `src/styles` | Estilos separados por tema |
| `pruebas` | Pruebas del catálogo, las fichas, la accesibilidad y la publicación |

## Cómo probarlo

Hace falta Node 24. Las pruebas usan el Chrome instalado.

```sh
npm ci
npm run dev
```

Para revisar los tipos, compilar y correr las pruebas:

```sh
npm run check
npm run build
npm test
```

## Calidad

Medí el inicio y la ficha de Casa del Lago con Lighthouse, en mi computadora y simulando un celular. El resultado fue 100 en rendimiento, accesibilidad y buenas prácticas.

En SEO da 69 porque el sitio pide no aparecer en los buscadores: no quiero que alguien encuentre en Google una casa que no existe. Con esa opción desactivada, da 100.

Las 40 pruebas recorren el sitio en Chrome. Revisan la búsqueda, las fichas, el uso con teclado, los enlaces, las cabeceras de seguridad y las reglas automáticas de WCAG 2.2 AA. Eso no reemplaza una revisión con personas que usan lectores de pantalla.

## Publicación

En cada cambio, GitHub Actions revisa las dependencias, los tipos y las pruebas. Si todo pasa en `main`, puede publicar el sitio en Cloudflare Workers. Para activarlo hay que cargar en el repositorio:

- los secretos `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`;
- la variable `SITE_URL`, con la dirección completa del sitio.

Sin `SITE_URL`, se verifica pero no se publica.

## Para adaptarlo

- **Casas y fotos:** se editan en `src/data/casas.ts`. Las fotos van en `src/assets/casas`, en formato `.webp`.
- **WhatsApp:** el número se carga en `src/utils/whatsapp.ts`. Ahora está vacío y WhatsApp pide elegir a quién escribir.
- **Buscadores:** el sitio pide no aparecer en Google porque la inmobiliaria es ficticia. Para un sitio real, se compila con `INDEXAR=true`.
- **Dependencias:** los `overrides` de `package.json` corrigen avisos de seguridad de SVGO. Conviene revisarlos al actualizar.

## Créditos de las fotos

Las fotos de las casas son de Unsplash y están en `src/assets/casas`.

- los-tilos-frente.webp https://images.unsplash.com/photo-1600596542815-ffad4c1539a9
- del-lago-frente.webp https://images.unsplash.com/photo-1613490493576-7fde63acd811
- las-acacias-frente.webp https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde
- del-bosque-frente.webp https://images.unsplash.com/photo-1600585154340-be6161a56a0c
- horizonte-frente.webp https://images.unsplash.com/photo-1613977257363-707ba9348227
- la-calma-living.webp https://images.unsplash.com/photo-1600607687939-ce8a6c25118c
- los-tilos-cocina.webp https://images.unsplash.com/photo-1600566752229-250ed79470f8
- los-tilos-dormitorio.webp https://images.unsplash.com/photo-1616594039964-ae9021a400a0
- del-lago-ventanales.webp https://images.unsplash.com/photo-1600573472550-8090b5e0745e
- del-lago-living.webp https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea
- las-acacias-cocina.webp https://images.unsplash.com/photo-1600489000022-c2086d79f9d4
- las-acacias-living.webp https://images.unsplash.com/photo-1600210492486-724fe5c67fb0
- del-bosque-comedor.webp https://images.unsplash.com/photo-1600607687920-4e2a09cf159d
- del-bosque-living.webp https://images.unsplash.com/photo-1618221195710-dd6b41faaea6
- horizonte-living.webp https://images.unsplash.com/photo-1616486338812-3dadae4b4ace
- horizonte-bano.webp https://images.unsplash.com/photo-1584622650111-993a426fbf0a
- la-calma-cocina.webp https://images.unsplash.com/photo-1600585152220-90363fe7e115
- la-calma-dormitorio.webp https://images.unsplash.com/photo-1600607687644-c7171b42498f
