// Lo que Google muestra de cada página en los resultados
const SITIO = 'https://tours-ttc.vercel.app'

const PAGINAS = {
  '/': {
    titulo: 'Tours TTC | Renta de autobuses para viajes en grupo',
    descripcion: 'Renta de autobuses para turismo, servicio ejecutivo, congresos y traslados especiales a todo México. Cotiza por WhatsApp.',
  },
  '/nosotros': {
    titulo: 'Nosotros | Tours TTC',
    descripcion: 'Conoce Tours TTC: transporte de pasajeros en autobús con seguridad, puntualidad y atención personalizada.',
  },
  '/servicios': {
    titulo: 'Servicios y autobuses | Tours TTC',
    descripcion: 'Autobuses Irizar para grupos, excursiones, congresos y empresas. Conoce las unidades por dentro y su distribución de asientos.',
  },
  '/destinos': {
    titulo: 'Viajes en autobús a Huatulco, Acapulco, Vallarta y más | Tours TTC',
    descripcion: 'Renta de autobús para tu grupo a Huatulco, Acapulco, Vallarta, Oaxaca, Cristo Roto, San Juan de los Lagos y Ciudad Juárez.',
  },
  '/cotizar': {
    titulo: 'Cotiza tu viaje en autobús | Tours TTC',
    descripcion: 'Cotiza la renta de un autobús para tu grupo. Llena el formulario y envíalo por WhatsApp.',
  },
  '/contacto': {
    titulo: 'Contacto | Tours TTC',
    descripcion: 'Teléfono, WhatsApp, correo y redes sociales de Tours TTC para rentar un autobús.',
  },
}

function ponerEtiqueta(selector, atributo, valor) {
  document.head.querySelector(selector)?.setAttribute(atributo, valor)
}

export function actualizarDatosPagina(pathname) {
  const ruta = pathname.replace(/\/+$/, '') || '/'
  const conocida = ruta in PAGINAS
  const { titulo, descripcion } = PAGINAS[conocida ? ruta : '/']
  const direccion = SITIO + (conocida ? ruta : '/')

  document.title = titulo
  ponerEtiqueta('meta[name="description"]', 'content', descripcion)
  ponerEtiqueta('link[rel="canonical"]', 'href', direccion)
}
