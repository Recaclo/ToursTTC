// Datos de contacto de la empresa. Si cambia el número, solo se edita aquí.
// (Los croquis de la página de Servicios también lo llevan escrito en la imagen.)
export const TELEFONO_VISIBLE = '56 5217 9964'

// Formato internacional: 52 (México) + los 10 dígitos, sin espacios ni signos.
export const TELEFONO_INTERNACIONAL = '525652179964'

export function linkWhatsApp(mensaje) {
  return `https://wa.me/${TELEFONO_INTERNACIONAL}?text=${encodeURIComponent(mensaje)}`
}
