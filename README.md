# Alero Inmobiliaria

Hice Alero para probar cómo se siente buscar una casa desde el celular. Podés comparar precios, recorrer las fotos y volver a los resultados sin tener que cargar los filtros otra vez.

Es una demo de portfolio ambientada en la Zona Norte de Buenos Aires. La inmobiliaria, las propiedades, los precios y las opiniones son ficticios.

**[Ver la demo](https://alero-inmobiliaria.camilardzdev.workers.dev)** · Diseño y desarrollo: **Aemi Code**

## En computadora

![Inicio de Alero en una computadora, con el buscador sobre la foto principal](docs/computadora-inicio.webp)

![Ficha de Casa del Lago en una computadora, con la galería de fotos](docs/computadora-ficha.webp)

## En celular

| Inicio | Ficha de una casa |
| --- | --- |
| ![Inicio de Alero en un celular](docs/celular-inicio.webp) | ![Ficha de Casa del Lago en un celular](docs/celular-ficha.webp) |

## Una búsqueda de ejemplo

Probá buscar [casas en alquiler en Pilar](https://alero-inmobiliaria.camilardzdev.workers.dev/?op=Alquiler&zona=Pilar#propiedades). Abrí Casa del Bosque, recorré la galería con el teclado o deslizando las fotos y elegí **Volver a los resultados**. Vas a encontrar los mismos filtros.

Guardé la búsqueda en la URL para que puedas compartirla. La ficha también consulta `sessionStorage` para armar el enlace de vuelta. Si el navegador bloquea ese almacenamiento, el buscador sigue funcionando.

## Por qué elegí un sitio estático

Con seis casas de ejemplo me alcanzaba con un [archivo de datos](src/data/casas.ts). Astro genera una página por propiedad y el navegador se encarga de filtrar y ordenar las tarjetas. No hay base de datos ni panel de administración.

Preparé las fotos en varios tamaños. Las seis originales sumaban 1,6 MB. Al abrir la portada se descargan unos 200 KB de imágenes en el celular y 330 KB en la computadora.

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

Para revisar los tipos y probar el sitio compilado, ejecutá estos comandos en orden.

```sh
npm run check
npm run build
npm test
```

## Rendimiento y accesibilidad

Medí el inicio y la ficha de Casa del Lago con Lighthouse, en mi computadora y simulando un celular. El resultado fue 100 en rendimiento, accesibilidad y buenas prácticas.

En SEO da 69 porque el sitio pide no aparecer en los buscadores: no quiero que alguien encuentre en Google una casa que no existe. Con esa opción desactivada, da 100.

Las 40 pruebas recorren el sitio en Chrome. Revisan la búsqueda, las fichas, el uso con teclado, los enlaces, las cabeceras de seguridad y las reglas automáticas de WCAG 2.2 AA. Eso no reemplaza una revisión con personas que usan lectores de pantalla.

## Publicación

En cada cambio, GitHub Actions revisa las dependencias, los tipos y las pruebas. Cloudflare publica la demo cuando el cambio llega a `main`, con la configuración de `wrangler.jsonc`.

Para usar otro dominio, se cambia la dirección en `astro.config.mjs` o se define `SITE_URL` al compilar.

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
