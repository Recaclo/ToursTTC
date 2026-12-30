import { Link } from 'react-router-dom'
import logo from '../assets/logo-menu.png'

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="marca">
        <img src={logo} alt="" width="52" height="52" />
        Tours TTC
      </Link>
      <ul className="nav-links">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/nosotros">Nosotros</Link></li>
        <li><Link to="/servicios">Servicios</Link></li>
        <li><Link to="/destinos">Destinos</Link></li>
        <li><Link to="/contacto">Contacto</Link></li>
        <li><Link to="/cotizar" className="nav-cotizar">Cotizar</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar
