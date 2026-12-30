import { FaFacebookF, FaInstagram } from 'react-icons/fa6'
import { REDES } from '../contacto'

// Si agregas otra red en contacto.js, añade aquí su ícono (https://react-icons.github.io/react-icons/)
const ICONOS = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
}

function RedesSociales() {
  return (
    <ul className="redes">
      {REDES.map(({ nombre, url }) => {
        const Icono = ICONOS[nombre]
        return (
          <li key={nombre}>
            <a href={url} target="_blank" rel="noreferrer" aria-label={`${nombre} de Tours TTC`} title={nombre}>
              <Icono aria-hidden="true" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default RedesSociales
