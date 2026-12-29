import { TELEFONO_VISIBLE, TELEFONO_INTERNACIONAL } from '../contacto'

function Footer() {
  return (
    <footer className="footer">
      <p>Teléfono y WhatsApp: <a href={`tel:+${TELEFONO_INTERNACIONAL}`}>{TELEFONO_VISIBLE}</a></p>
      <p>© 2026 - Tour TTC</p>
    </footer>
  )
}

export default Footer
