import { useNavigate } from 'react-router-dom';
import {
  FaBriefcase, FaCalendarCheck, FaEarthAmericas, FaMapLocationDot, FaPeopleGroup, FaUmbrellaBeach,
} from 'react-icons/fa6';
import fotoServicios from '../assets/cabecera-servicios.jpg';
import croquisCentury from '../assets/Croquis-Autobus_0001.jpg';
import croquisPbUnaPuerta from '../assets/Croquis-Irizar-PB-1-puerta.jpg';
import croquisPbDosPuertas from '../assets/Croquis-Irizar-PB-2-puertas.jpg';
import century1 from '../assets/interiores/century-1.jpg';
import century2 from '../assets/interiores/century-2.jpg';
import century3 from '../assets/interiores/century-3.jpg';
import pbAzul1 from '../assets/interiores/pb-azul-1.jpg';
import pbAzul2 from '../assets/interiores/pb-azul-2.jpg';
import pbAzul3 from '../assets/interiores/pb-azul-3.jpg';
import pbBlanco1 from '../assets/interiores/pb-blanco-1.jpg';
import pbBlanco2 from '../assets/interiores/pb-blanco-2.jpg';
import pbBlanco3 from '../assets/interiores/pb-blanco-3.jpg';

// Para agregar otra unidad: importa sus imágenes arriba y añádela aquí.
// Interior: la primera foto es horizontal (4:3) y las otras dos verticales (3:4).
const UNIDADES = [
  { nombre: 'Irizar Century', croquis: croquisCentury, interior: [century1, century2, century3] },
  { nombre: 'Irizar PB azul de una puerta', croquis: croquisPbUnaPuerta, interior: [pbAzul1, pbAzul2, pbAzul3] },
  { nombre: 'Irizar PB blanco de dos puertas', croquis: croquisPbDosPuertas, interior: [pbBlanco1, pbBlanco2, pbBlanco3] },
];

function Servicios() {
  const navigate = useNavigate();

  return (
    <div className="servicios-page">
      {/* Cabecera de la página */}
      <header className="cabecera">
        <div className="cabecera-texto">
          <h1>Nuestros Servicios</h1>
          <p>
            En <strong>Tours TTC</strong> ofrecemos soluciones de transporte
            seguras, cómodas y confiables.
          </p>
        </div>
        <img src={fotoServicios} alt="Autobús blanco de Tours TTC en la entrada de un hotel en Vallarta" width="1400" height="1050" />
      </header>

      {/* Contenedor de servicios en Grid */}
      <section className="bloque">
        <div className="grid-servicios">
          <article className="tarjeta-servicio">
            <div className="decoracion-dorada"></div>
            <span className="icono-circulo"><FaBriefcase aria-hidden="true" /></span>
            <h2>Servicio Ejecutivo</h2>
            <p>
              Transporte de alta calidad para ejecutivos y empresas.
              Ideal para reuniones de negocio, traslados corporativos
              y atención a clientes VIP.
            </p>
          </article>

          <article className="tarjeta-servicio">
            <div className="decoracion-dorada"></div>
            <span className="icono-circulo"><FaUmbrellaBeach aria-hidden="true" /></span>
            <h2>Turismo</h2>
            <p>
              Viajes turísticos locales y foráneos con unidades cómodas
              y operadores capacitados, diseñados para disfrutar el trayecto
              con total tranquilidad.
            </p>
          </article>

          <article className="tarjeta-servicio">
            <div className="decoracion-dorada"></div>
            <span className="icono-circulo"><FaPeopleGroup aria-hidden="true" /></span>
            <h2>Traslado de Grupos</h2>
            <p>
              Soluciones eficientes para el traslado de grupos escolares,
              empresariales, deportivos o sociales, adaptándonos al tamaño
              y necesidades de cada grupo.
            </p>
          </article>

          <article className="tarjeta-servicio">
            <div className="decoracion-dorada"></div>
            <span className="icono-circulo"><FaCalendarCheck aria-hidden="true" /></span>
            <h2>Congresos y Eventos</h2>
            <p>
              Coordinación logística para congresos, convenciones y eventos
              especiales, garantizando puntualidad y organización en cada traslado.
            </p>
          </article>

          <article className="tarjeta-servicio">
            <div className="decoracion-dorada"></div>
            <span className="icono-circulo"><FaMapLocationDot aria-hidden="true" /></span>
            <h2>Excursiones</h2>
            <p>
              Transporte cómodo y seguro para excursiones escolares,
              culturales o recreativas, cuidando cada detalle del viaje.
            </p>
          </article>

          <article className="tarjeta-servicio">
            <div className="decoracion-dorada"></div>
            <span className="icono-circulo"><FaEarthAmericas aria-hidden="true" /></span>
            <h2>Charter Internacional</h2>
            <p>
              Servicio especializado para grupos internacionales,
              ofreciendo atención personalizada, operadores bilingües
              y rutas planeadas.
            </p>
          </article>
        </div>
      </section>

      {/* Sección de Unidades */}
      <section className="seccion-croquis">
        <div className="croquis-header">
          <h2>Nuestras Unidades</h2>
          <p>Conócelas por dentro y revisa la distribución de asientos.</p>
        </div>
        <div className="galeria-croquis">
          {UNIDADES.map((unidad) => (
            <article className="unidad" key={unidad.nombre}>
              <h3>{unidad.nombre}</h3>
              <div className="croquis-card">
                <img
                  src={unidad.croquis}
                  alt={`Croquis del autobús ${unidad.nombre}: distribución de asientos y ficha técnica`}
                  className="img-croquis"
                  width="1500"
                  height="844"
                  loading="lazy"
                />
              </div>
              <div className="destino-fotos">
                {unidad.interior.map((foto, i) => (
                  <img
                    key={foto}
                    src={foto}
                    alt={`Interior del autobús ${unidad.nombre}, foto ${i + 1}`}
                    className={i === 0 ? 'foto-horizontal' : 'foto-vertical'}
                    width={i === 0 ? 1000 : 720}
                    height={i === 0 ? 750 : 960}
                    loading="lazy"
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Botón de acción final */}
      <section className="cta-servicios">
        <h3>¿Listo para viajar con nosotros?</h3>
        <button className="btn-principal" onClick={() => navigate('/cotizar')}>Solicitar Cotización</button>
      </section>
    </div>
  );
}

export default Servicios;