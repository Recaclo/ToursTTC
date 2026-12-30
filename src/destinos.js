// Destinos que se muestran en Inicio y en la página Destinos.
// Para agregar uno: guarda sus fotos (ligeras) en src/assets/destinos/, impórtalas y añádelo a la lista.
// La primera foto es la principal y va horizontal (4:3).
import huatulco1 from './assets/destinos/huatulco-1.jpg'
import huatulco2 from './assets/destinos/huatulco-2.jpg'
import huatulco3 from './assets/destinos/huatulco-3.jpg'
import acapulco1 from './assets/destinos/acapulco-1.jpg'
import acapulco2 from './assets/destinos/acapulco-2.jpg'
import acapulco3 from './assets/destinos/acapulco-3.jpg'
import vallarta1 from './assets/destinos/vallarta-1.jpg'
import vallarta2 from './assets/destinos/vallarta-2.jpg'
import oaxaca1 from './assets/destinos/oaxaca-1.jpg'
import oaxaca2 from './assets/destinos/oaxaca-2.jpg'
import oaxaca3 from './assets/destinos/oaxaca-3.jpg'
import cristoRoto1 from './assets/destinos/cristo-roto-1.jpg'
import cristoRoto2 from './assets/destinos/cristo-roto-2.jpg'
import cristoRoto3 from './assets/destinos/cristo-roto-3.jpg'
import sanJuan1 from './assets/destinos/san-juan-1.jpg'
import sanJuan2 from './assets/destinos/san-juan-2.jpg'
import juarez1 from './assets/destinos/juarez-1.jpg'
import juarez2 from './assets/destinos/juarez-2.jpg'
import juarez3 from './assets/destinos/juarez-3.jpg'

const horizontal = (src, alt) => ({ src, alt, ancho: 1000, alto: 750 })
const vertical = (src, alt) => ({ src, alt, ancho: 720, alto: 960 })

export const DESTINOS = [
  {
    nombre: 'Huatulco',
    estado: 'Oaxaca',
    fotos: [
      horizontal(huatulco1, 'Autobús azul de Tours TTC junto a las letras de Huatulco'),
      vertical(huatulco2, 'Vista del mar desde un acantilado con cactus en Huatulco'),
      vertical(huatulco3, 'Playa de aguas claras con palapas en Huatulco'),
    ],
  },
  {
    nombre: 'Acapulco',
    estado: 'Guerrero',
    fotos: [
      horizontal(acapulco1, 'Autobús de Tours TTC en la entrada de Playa Puerto Marqués, Acapulco'),
      vertical(acapulco2, 'Playa de Acapulco con palmeras, palapas y alberca'),
      vertical(acapulco3, 'Bahía de Acapulco al anochecer'),
    ],
  },
  {
    nombre: 'Vallarta',
    estado: 'Jalisco y Riviera Nayarit',
    fotos: [
      horizontal(vallarta1, 'Autobús blanco de Tours TTC en la entrada de un hotel en Vallarta'),
      horizontal(vallarta2, 'Autobús blanco de Tours TTC entre palmeras en Vallarta'),
    ],
  },
  {
    nombre: 'Oaxaca Centro',
    estado: 'Oaxaca',
    fotos: [
      horizontal(oaxaca1, 'Templo de Santo Domingo en el centro de Oaxaca'),
      vertical(oaxaca2, 'Calle del centro de Oaxaca adornada con listones de colores'),
      vertical(oaxaca3, 'Alebrije en una calle del centro de Oaxaca'),
    ],
  },
  {
    nombre: 'Cristo Roto',
    estado: 'Aguascalientes',
    fotos: [
      horizontal(cristoRoto1, 'Autobuses de Tours TTC al atardecer junto a la presa del Cristo Roto'),
      vertical(cristoRoto2, 'Escultura del Cristo Roto vista desde el agua'),
      vertical(cristoRoto3, 'Letras de colores del Cristo Roto'),
    ],
  },
  {
    nombre: 'San Juan de los Lagos',
    estado: 'Jalisco',
    fotos: [
      horizontal(sanJuan1, 'Catedral de San Juan de los Lagos iluminada de noche'),
      vertical(sanJuan2, 'Catedral de San Juan de los Lagos de día'),
    ],
  },
  {
    nombre: 'Ciudad Juárez',
    estado: 'Chihuahua',
    fotos: [
      horizontal(juarez1, 'Autobús de Tours TTC en carretera al atardecer rumbo a Ciudad Juárez'),
      vertical(juarez2, 'Letrero de carretera hacia Ciudad Juárez'),
      vertical(juarez3, 'Monumento amarillo a la orilla de la carretera en Ciudad Juárez'),
    ],
  },
]

// Abre el formulario con el destino ya escrito
export function linkCotizar(destino) {
  return `/cotizar?destino=${encodeURIComponent(destino)}`
}
