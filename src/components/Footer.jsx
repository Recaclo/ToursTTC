import { CORREO, TELEFONO_VISIBLE, TELEFONO_INTERNACIONAL } from '../contacto'
import RedesSociales from './RedesSociales'

function Footer() {
  return (
    <footer className="footer">
      <p>Teléfono y WhatsApp: <a href={`tel:+${TELEFONO_INTERNACIONAL}`}>{TELEFONO_VISIBLE}</a></p>
      <p>Correo: <a href={`mailto:${CORREO}`}>{CORREO}</a></p>
      <RedesSociales />
      <p>© 2026 - Tour TTC</p>
    </footer>
  )
}

export default Footer
