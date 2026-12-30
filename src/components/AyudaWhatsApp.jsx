import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaWhatsapp, FaXmark } from 'react-icons/fa6'
import { linkWhatsApp } from '../contacto'

// Lo que se le pide al cliente para cotizar
const DATOS = [
  'Fecha de salida',
  'Fecha de regreso',
  'Destino',
  'Punto de salida',
  'Número de pasajeros',
  'Horarios',
  'Movimientos requeridos durante el viaje',
]

function AyudaWhatsApp() {
  const [abierto, setAbierto] = useState(false)

  return (
    <div className="ayuda">
      {abierto && (
        <section className="ayuda-panel" aria-label="Ayuda para cotizar">
          <h2>¡Hola! ¿Quieres cotizar un viaje?</h2>
          <p>Para darte una tarifa correcta necesitamos:</p>
          <ol>
            {DATOS.map((dato) => <li key={dato}>{dato}</li>)}
          </ol>
          <p>Con eso revisamos disponibilidad y te enviamos una cotización formal.</p>
          <Link className="btn-principal" to="/cotizar">Llenar el formulario</Link>
          <a className="btn-whatsapp" href={linkWhatsApp('Hola Tours TTC, me gustaría cotizar un viaje.')} target="_blank" rel="noreferrer">
            Escribir por WhatsApp
          </a>
        </section>
      )}
      <button
        type="button"
        className="ayuda-boton"
        aria-expanded={abierto}
        aria-label={abierto ? 'Cerrar ayuda' : 'Cotizar por WhatsApp'}
        onClick={() => setAbierto(!abierto)}
      >
        {abierto ? <FaXmark aria-hidden="true" /> : <FaWhatsapp aria-hidden="true" />}
      </button>
    </div>
  )
}

export default AyudaWhatsApp
