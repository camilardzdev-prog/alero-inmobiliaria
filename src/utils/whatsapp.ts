// Código de país y solo dígitos. Vacío, WhatsApp pide elegir el destinatario.
const telefono: string = ''
export function consulta(asunto = 'comprar o alquilar una casa') {
  if (telefono && !/^[1-9][0-9]{6,14}$/.test(telefono)) throw new Error('Número de WhatsApp inválido')
  const mensaje = `Hola, Alero. Quisiera consultar por ${asunto}.`
  return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`
}
