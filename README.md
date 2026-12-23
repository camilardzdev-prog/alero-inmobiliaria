# Alero Inmobiliaria

Sitio inmobiliario conceptual para Zona Norte, Buenos Aires. Diseño y desarrollo front-end de **Aemi Code**.

La inmobiliaria, las propiedades, los precios y los testimonios son ficticios. No fue un encargo de un cliente real.

![Portada de Alero en escritorio](docs/inicio-escritorio.webp)

| Ficha de propiedad | Celular |
| --- | --- |
| <img src="docs/ficha-escritorio.webp" alt="Ficha de Casa del Lago" width="520"> | <img src="docs/inicio-celular.webp" alt="Portada en celular" width="240"> |

## El caso

**Problema.** Quien busca casa necesita comparar zona, precio y tamaño con rapidez. Una inmobiliaria chica necesita mostrar su catálogo y recibir consultas claras sin mantener un sistema complejo.

**Decisiones.** El buscador está en la portada, cada ficha responde las preguntas básicas y el contacto se hace por WhatsApp con el mensaje ya escrito. El sitio es estático, así que no guarda datos personales ni necesita un servidor propio.

**Resultado.** Un catálogo navegable de seis casas, probado en tres anchos de pantalla. Las fotos pasaron de un único archivo de 1450 px a varios tamaños. Al abrir la portada se descargan unos 200 KB de fotos en un celular de pantalla 3x y unos 330 KB en un escritorio de pantalla 2x. Antes, las seis fotos sumaban 1,6 MB.

El mismo caso está publicado dentro del sitio, en `/proyecto/`.

## Cómo funciona

1. Los datos de las casas están en `src/data/casas.ts`.
2. Al compilar, Astro genera el inicio, una ficha por casa, la página del caso y la 404.
3. En el navegador, el buscador muestra u oculta tarjetas y guarda los filtros y el orden en la dirección. Por ejemplo, `/?op=Alquiler&precio=2000&orden=precio-asc` abre esa búsqueda. Los topes de precio son distintos para venta y alquiler, así que elegir uno también define la operación.
4. Desde una ficha se puede volver a los mismos resultados. La última búsqueda se guarda solo en esa pestaña.
5. Los botones de contacto abren WhatsApp con la casa consultada en el mensaje.

| Carpeta o archivo | Contenido |
| --- | --- |
| `src/pages` | Inicio, fichas, caso y página 404 |
| `src/components` | Carrusel, buscador, tarjeta y galería |
| `src/scripts` | Un archivo por función: menú, carrusel, catálogo, búsqueda, galería y ficha |
| `src/styles` | Estilos por tema: base, inicio, catálogo y ficha |
| `src/data` | Propiedades y zonas en `casas.ts`, textos del inicio en `contenido.ts` |
| `src/utils` | Precios, casas similares, mapa y enlace de WhatsApp |
| `src/Layout.astro` | Encabezado, pie y vista previa al compartir |
| `prueba.mjs` | Pruebas en Chrome |

## Qué se implementó

- Diseño adaptable a celular, tablet y escritorio.
- Filtros por operación, zona, dormitorios y precio que se pueden compartir, con orden y cantidad de resultados.
- Fichas con medidas, terreno, cocheras, antigüedad, características, zona, enlace al mapa y propiedades similares.
- Galería de tres fotos por casa, con miniaturas y vista a pantalla completa. Se maneja con botones, teclado o deslizando el dedo.
- Precio y WhatsApp siempre a mano en la ficha, con un mensaje que nombra la casa.
- Accesibilidad: enlace para saltar al contenido, menús con nombre, avisos para lectores de pantalla, foco visible, controles de al menos 24 px y respeto por la preferencia de menos movimiento.
- Fotos en varios tamaños según la pantalla.
- Título, descripción e imagen propios de cada casa al compartir el enlace.
- Fuentes de respaldo con medidas equivalentes, para que la portada no se mueva al cargar.
- Menú móvil que se cierra con Escape o al tocar afuera.
- Página 404 y cabeceras de seguridad.

**Tecnología:** Astro, TypeScript, Tailwind CSS y Playwright.

## Cómo presentarlo

> Alero es un proyecto conceptual de diseño y desarrollo front-end para una inmobiliaria. Diseñé la experiencia de búsqueda y desarrollé un catálogo estático, adaptable y probado en distintos tamaños de pantalla.

Para una demostración corta: buscar alquileres hasta USD 2.000, ordenar por precio, abrir una casa, ampliar las fotos, mostrar la consulta por WhatsApp y volver a los resultados.

Conviene aclarar que no incluye panel de carga ni base de datos.

## Uso

Requiere Node 24. Las pruebas usan el Chrome instalado.

```sh
npm ci            # instalar dependencias
npm run dev       # editar
npm run check     # revisar tipos
npm run build     # compilar en dist
npm test          # probar lo compilado; genera vista.png
npm run preview   # recorrer lo compilado
```

Para sumar fotos a una casa, guardarlas en `src/assets/casas` como `.webp` y agregarlas a su lista `fotos` en `src/data/casas.ts`, con el nombre del archivo y una descripción.

## Antes de publicar

- **Dominio:** definir `SITE_URL` al compilar, por ejemplo `https://midominio.com`. La vista previa al compartir usa esa dirección. En Cloudflare Pages, si falta, se usa la dirección de cada despliegue.
- **Cloudflare Pages:** rama `main`, Node 24, comando `npm run build` y salida `dist`. Verificar HTTPS y las cabeceras de `public/_headers` en la URL final.
- **Buscadores:** la demo lleva `noindex` en `src/Layout.astro` y en `public/_headers`. El enlace funciona, pero se pide a los buscadores que no lo muestren. Para un sitio real hay que retirar ambos.
- **WhatsApp:** `telefono` está vacío en `src/utils/whatsapp.ts`, así que WhatsApp pide elegir un destinatario. Para un sitio real, usar código de país y solo dígitos.
- **Uso real:** reemplazar marca, propiedades, textos, fotos y testimonios.
- **Dependencias:** revisar `npm audit` al actualizar. Los `overrides` de SVGO corrigen alertas de css-what y domutils.

## Fotos de muestra

Están en `src/assets/casas`. Son fotos ilustrativas de Unsplash.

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
