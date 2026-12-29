import { Link } from 'react-router-dom';
import { TELEFONO_VISIBLE, TELEFONO_INTERNACIONAL, linkWhatsApp } from '../contacto';

function Contacto() {
  return (
    <div className="bloque">
      <h2>Contacto</h2>
      <p>Llámanos o escríbenos por WhatsApp.</p>
      <p className="telefono-contacto">
        <a href={`tel:+${TELEFONO_INTERNACIONAL}`}>{TELEFONO_VISIBLE}</a>
      </p>
      <div className="acciones-contacto">
        <a className="btn-whatsapp" href={linkWhatsApp('Hola Tours TTC, me gustaría recibir información.')} target="_blank" rel="noreferrer">
          Escribir por WhatsApp
        </a>
        <Link className="btn-principal" to="/cotizar">Cotizar un viaje</Link>
      </div>
    </div>
  );
}

export default Contacto;
