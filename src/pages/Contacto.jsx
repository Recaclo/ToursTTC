import { Link } from 'react-router-dom';
import RedesSociales from '../components/RedesSociales';
import { CORREO, TELEFONO_VISIBLE, TELEFONO_INTERNACIONAL, linkWhatsApp } from '../contacto';

function Contacto() {
  return (
    <div className="bloque">
      <h2>Contacto</h2>
      <p>Llámanos, escríbenos por WhatsApp o mándanos un correo.</p>
      <p className="telefono-contacto">
        <a href={`tel:+${TELEFONO_INTERNACIONAL}`}>{TELEFONO_VISIBLE}</a>
      </p>
      <p className="correo-contacto">
        <a href={`mailto:${CORREO}`}>{CORREO}</a>
      </p>
      <div className="acciones-contacto">
        <a className="btn-whatsapp" href={linkWhatsApp('Hola Tours TTC, me gustaría recibir información.')} target="_blank" rel="noreferrer">
          Escribir por WhatsApp
        </a>
        <Link className="btn-principal" to="/cotizar">Cotizar un viaje</Link>
      </div>
      <h3 className="titulo-redes">Síguenos en redes</h3>
      <RedesSociales />
    </div>
  );
}

export default Contacto;
