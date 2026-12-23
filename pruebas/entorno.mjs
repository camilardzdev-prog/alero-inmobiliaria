import { existsSync, readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, resolve, sep } from 'node:path'
import { after, before } from 'node:test'
import { chromium } from 'playwright-core'
const raiz = resolve('dist')
const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
}
export const anchos = [375, 820, 1440]
export const casas = ['los-tilos', 'del-lago', 'las-acacias', 'del-bosque', 'horizonte', 'la-calma']
export const rutas = ['/', ...casas.map(casa => `/casas/${casa}/`), '/proyecto/']
export const leer = archivo => readFileSync(resolve(raiz, archivo), 'utf8')
export const existe = ruta => existsSync(resolve(raiz, `.${ruta}`))
/** Interpreta dist/_headers: cada ruta sin sangría y debajo sus cabeceras. */
function leerCabeceras() {
  const reglas = []
  for (const linea of leer('_headers').split(/\r?\n/).filter(texto => texto.trim())) {
    if (!/^\s/.test(linea)) reglas.push({ prefijo: linea.trim().replace('*', ''), valores: {} })
    else reglas.at(-1).valores[linea.split(':')[0].trim()] = linea.slice(linea.indexOf(':') + 1).trim()
  }
  return ruta => Object.assign({}, ...reglas.filter(r => ruta.startsWith(r.prefijo)).map(r => r.valores))
}
/** Imita a Cloudflare: mismas cabeceras y página 404 propia. */
function crearServidor() {
  const cabeceras = leerCabeceras()
  return createServer((pedido, respuesta) => {
    const ruta = new URL(pedido.url, 'http://localhost').pathname
    const pedida = resolve(raiz, `.${ruta}${ruta.endsWith('/') ? 'index.html' : ''}`)
    const valida = pedida.startsWith(raiz + sep) && existsSync(pedida)
    const archivo = valida ? pedida : resolve(raiz, '404.html')
    const tipo = tipos[extname(archivo)] ?? 'application/octet-stream'
    respuesta.writeHead(valida ? 200 : 404, { ...cabeceras(ruta), 'Content-Type': tipo })
    respuesta.end(readFileSync(archivo))
  })
}
/** Prepara servidor y navegador para un archivo de pruebas. */
export function iniciar() {
  const entorno = {}
  let servidor
  let navegador
  before(async () => {
    servidor = crearServidor()
    await new Promise(listo => servidor.listen(0, '127.0.0.1', listo))
    entorno.base = `http://127.0.0.1:${servidor.address().port}`
    navegador = await chromium.launch({ channel: 'chrome', headless: true })
  })
  after(async () => {
    await navegador?.close()
    servidor?.close()
  })
  entorno.abrir = async (ruta = '/', { ancho = 1440, alto = 900, preparar, ...opciones } = {}) => {
    const contexto = await navegador.newContext({ viewport: { width: ancho, height: alto }, ...opciones })
    const pagina = await contexto.newPage()
    pagina.setDefaultTimeout(8000)
    pagina.errores = []
    pagina.on('pageerror', error => pagina.errores.push(error.message))
    pagina.on('console', mensaje => {
      if (mensaje.type() === 'error') pagina.errores.push(mensaje.text())
    })
    await preparar?.(pagina)
    pagina.respuesta = await pagina.goto(entorno.base + ruta)
    return pagina
  }
  return entorno
}
