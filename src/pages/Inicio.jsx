import { Link } from 'react-router-dom';
import {
  FaAward, FaBriefcase, FaCalendarCheck, FaEarthAmericas, FaHeadset, FaMapLocationDot, FaPeopleGroup, FaShieldHalved, FaTv, FaUmbrellaBeach,
} from 'react-icons/fa6';
import fotoHero from '../assets/portada.jpg';
import { DESTINOS, linkCotizar } from '../destinos';

// Los primeros tres de la lista
const DESTACADOS = DESTINOS.slice(0, 3);

const SERVICIOS = [
  { Icono: FaBriefcase, titulo: 'Servicio Ejecutivo', texto: 'Viajes corporativos con confort total.' },
  { Icono: FaUmbrellaBeach, titulo: 'Turismo', texto: 'Conoce los mejores destinos de México.' },
  { Icono: FaPeopleGroup, titulo: 'Traslado de Grupos', texto: 'Escolares, empresariales, deportivos o sociales.' },
  { Icono: FaCalendarCheck, titulo: 'Congresos y Eventos', texto: 'Puntualidad en citas profesionales.' },
  { Icono: FaMapLocationDot, titulo: 'Excursiones', texto: 'Diversión segura para escuelas y familias.' },
  { Icono: FaEarthAmericas, titulo: 'Charter Internacional', texto: 'Atención especializada a extranjeros.' },
];

const RAZONES = [
  { Icono: FaAward, titulo: 'Desde 1995', texto: 'Más de 30 años transportando grupos.' },
  { Icono: FaShieldHalved, titulo: 'Viaje asegurado', texto: 'Seguro de viajero incluido.' },
  { Icono: FaTv, titulo: 'Unidades equipadas', texto: 'Aire acondicionado, baño, pantallas y cargadores USB.' },
  { Icono: FaHeadset, titulo: 'Atención personalizada', texto: 'Armamos la ruta y los horarios según tu grupo.' },
];

function Inicio() {
  return (
    <div className="inicio">
      {/* PORTADA */}
      <section className="cabecera cabecera-inicio">
        <div className="cabecera-texto">
          <h1>Renta de autobuses para viajes en grupo</h1>
          <p>
            Turismo, servicio ejecutivo, congresos y traslados especiales
            a todo México.
          </p>
          <Link to="/cotizar" className="btn-principal">Cotiza tu viaje</Link>
        </div>
        <img src={fotoHero} alt="Autobús azul de Tours TTC entre palmeras en Huatulco" width="1672" height="941" />
      </section>

      {/* SOBRE NOSOTROS */}
      <section className="bloque">
        <h2>¿Quiénes Somos?</h2>
        <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem' }}>
          En <strong>Tours TTC</strong> transportamos pasajeros desde 1995,
          comprometidos con la seguridad, puntualidad y comodidad en
          cada viaje.
        </p>
      </section>

      {/* DESTINOS */}
      <section className="bloque">
        <h2>Viaja con Nosotros</h2>
        <div className="destinos-destacados">
          {DESTACADOS.map(({ nombre, estado, fotos: [foto] }) => (
            <Link className="tarjeta-destino" to={linkCotizar(nombre)} key={nombre}>
              <img src={foto.src} alt={foto.alt} width={foto.ancho} height={foto.alto} loading="lazy" />
              <strong>{nombre}</strong>
              <span>{estado}</span>
              <span className="tarjeta-destino-accion">Cotizar este viaje</span>
            </Link>
          ))}
        </div>
        <Link to="/destinos" className="btn-principal">Ver todos los destinos</Link>
      </section>

      {/* SERVICIOS */}
      <section className="franja-blanca">
        <div className="bloque">
          <h2>Nuestros Servicios</h2>
          <ul className="lista-servicios">
            {SERVICIOS.map((servicio) => (
              <li key={servicio.titulo}>
                <span className="icono-circulo"><servicio.Icono aria-hidden="true" /></span>
                <strong>{servicio.titulo}</strong>
                <p>{servicio.texto}</p>
              </li>
            ))}
          </ul>
          <Link to="/servicios" className="btn-principal">Ver servicios y autobuses</Link>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="razones">
        <h2>¿Por qué elegirnos?</h2>
        <ul>
          {RAZONES.map((razon) => (
            <li key={razon.titulo}>
              <razon.Icono aria-hidden="true" />
              <strong>{razon.titulo}</strong>
              <p>{razon.texto}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default Inicio;
