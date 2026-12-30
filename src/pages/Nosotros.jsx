import { Link } from 'react-router-dom';
import { FaHandshake, FaShieldHalved, FaStar } from 'react-icons/fa6';
import fotoCabecera from '../assets/cabecera-nosotros.jpg';
import fotoTrayectoria from '../assets/nosotros.jpg';

function Nosotros() {
  return (
    <div className="nosotros">
      {/* HEADER DE PÁGINA */}
      <header className="cabecera">
        <div className="cabecera-texto">
          <h1>Sobre Tours TTC</h1>
          <p>Más de 20 años conectando destinos con seguridad.</p>
        </div>
        <img src={fotoCabecera} alt="Tres autobuses de Tours TTC al atardecer" width="1122" height="842" />
      </header>

      {/* SECCIÓN HISTORIA / IDENTIDAD */}
      <section className="bloque">
        <div className="contenedor-historia">
          <div className="texto-historia">
            <h2>Nuestra Trayectoria</h2>
            <p>
              Tours TTC nació con la visión de ofrecer un transporte que combine la 
              calidez humana con la excelencia operativa. Nos especializamos en 
              entender que cada viaje es único, ya sea un traslado ejecutivo o una 
              excursión familiar.
            </p>
          </div>
          <img src={fotoTrayectoria} alt="Autobús azul de Tours TTC frente a un hotel en Huatulco" width="847" height="900" loading="lazy" />
        </div>
      </section>

      {/* SECCIÓN MISIÓN Y VISIÓN */}
      <section className="bloque-oscuro">
        <div className="grid-mision-vision">
          <div className="tarjeta-mv">
            <h3>Nuestra Misión</h3>
            <p>Proporcionar servicios de transporte terrestre seguros, puntuales y confortables, superando las expectativas de nuestros clientes a través de un equipo profesional y unidades de vanguardia.</p>
          </div>
          <div className="tarjeta-mv">
            <h3>Nuestra Visión</h3>
            <p>Ser la empresa líder en soluciones de transporte en la región, reconocida por nuestra innovación constante y el compromiso inquebrantable con la seguridad del pasajero.</p>
          </div>
        </div>
      </section>

      {/* SECCIÓN VALORES */}
      <section className="bloque">
        <h2>Nuestros Valores</h2>
        <div className="grid-valores">
          <div className="valor">
            <span className="icono-circulo"><FaShieldHalved aria-hidden="true" /></span>
            <h4>Seguridad</h4>
            <p>Nuestra prioridad absoluta en cada kilómetro recorrido.</p>
          </div>
          <div className="valor">
            <span className="icono-circulo"><FaHandshake aria-hidden="true" /></span>
            <h4>Integridad</h4>
            <p>Transparencia y honestidad en cada trato comercial.</p>
          </div>
          <div className="valor">
            <span className="icono-circulo"><FaStar aria-hidden="true" /></span>
            <h4>Calidad</h4>
            <p>Atención al detalle para una experiencia premium.</p>
          </div>
        </div>
      </section>

      <section className="cta-servicios">
        <h3>¿Planeas un viaje en grupo?</h3>
        <Link className="btn-principal" to="/cotizar">Solicitar Cotización</Link>
      </section>
    </div>
  );
}

export default Nosotros;