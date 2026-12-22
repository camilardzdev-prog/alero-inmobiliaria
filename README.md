# Alero Inmobiliaria

Demostración local para Zona Norte. Incluye inicio, catálogo, seis fichas, servicios, opiniones, preguntas frecuentes y tasación. Los datos son ficticios.

## Uso
Con Node 24, ejecutar npm ci si faltan dependencias. Para editar, npm run dev. Para validar, npm run check y npm run build. Luego npm test usa Chrome instalado y un servidor temporal de loopback con las cabeceras de dist/_headers. Genera vista.png. Para navegar, npm run preview.

## Seguridad y publicación pendiente
- Sitio estático sin formularios de envío, base de datos ni claves. No guardar secretos en public ni en el código. Revisar npm audit al actualizar. Los overrides de SVGO corrigen alertas de css-what y domutils. Revisarlos cuando SVGO actualice sus dependencias.
- Configurar telefono en src/data/casas.ts con código de país y solo dígitos. Mientras esté vacío, wa.me comparte el mensaje sin un destinatario fijo. Reemplazar propiedades, textos, imágenes, testimonios y marca antes de publicar.
- Git local sin remoto. Para el despliegue futuro conectar la rama main de GitHub a Cloudflare Pages, con Node 24, npm run build y salida dist. Verificar HTTPS y las cabeceras de public/_headers en la URL definitiva. La demo lleva noindex tanto en Layout.astro como en _headers. Retirar ambos al habilitar la indexación. Noindex no restringe el acceso.

## Fotos de muestra
- 0.webp https://images.unsplash.com/photo-1600596542815-ffad4c1539a9
- 1.webp https://images.unsplash.com/photo-1613490493576-7fde63acd811
- 2.webp https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde
- 3.webp https://images.unsplash.com/photo-1600585154340-be6161a56a0c
- 4.webp https://images.unsplash.com/photo-1613977257363-707ba9348227
- 5.webp https://images.unsplash.com/photo-1600607687939-ce8a6c25118c
