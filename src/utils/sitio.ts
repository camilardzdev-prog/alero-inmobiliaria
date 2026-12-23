import { casas } from '../data/casas'
/** Alero es ficticia: solo se ofrece a los buscadores si se compila con INDEXAR=true. */
export const indexable = process.env.INDEXAR === 'true'
export const rutas = ['/', ...casas.map(casa => `/casas/${casa.slug}/`), '/proyecto/']
