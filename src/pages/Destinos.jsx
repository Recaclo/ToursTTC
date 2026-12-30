import { Link } from 'react-router-dom';
import { DESTINOS, linkCotizar } from '../destinos';

function Destinos() {
  return (
    <div className="bloque">
      <h1 className="titulo-pagina">Destinos</h1>
      <p>Algunos de los lugares a los que viajamos. ¿Vas a otro? También lo cotizamos.</p>

      {DESTINOS.map((destino) => (
        <section className="destino" key={destino.nombre}>
          <div className="destino-encabezado">
            <div>
              <h2>{destino.nombre}</h2>
              <p>{destino.estado}</p>
            </div>
            <Link className="btn-principal" to={linkCotizar(destino.nombre)} aria-label={`Cotizar viaje a ${destino.nombre}`}>
              Cotizar
            </Link>
          </div>
          <div className="destino-fotos">
            {destino.fotos.map((foto) => (
              <img
                key={foto.src}
                src={foto.src}
                alt={foto.alt}
                width={foto.ancho}
                height={foto.alto}
                className={foto.ancho > foto.alto ? 'foto-horizontal' : 'foto-vertical'}
                loading="lazy"
              />
            ))}
          </div>
        </section>
      ))}

      <Link className="btn-principal" to="/cotizar">Cotizar otro destino</Link>
    </div>
  );
}

export default Destinos;
