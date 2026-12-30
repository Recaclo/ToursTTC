import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { linkWhatsApp } from '../contacto';
import PreguntasFrecuentes from '../components/PreguntasFrecuentes';

const DATOS_INICIALES = {
  nombre: '',
  origen: '',
  destino: '',
  pasajeros: '',
  salida: '',
  horaSalida: '',
  regreso: '',
  horaRegreso: '',
  detalles: ''
};

// Fecha de hoy en formato AAAA-MM-DD, según la hora local del cliente
function fechaDeHoy() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

// 2027-01-15 -> 15/01/2027
function formatearFecha(fecha) {
  return fecha.split('-').reverse().join('/');
}

// 15/01/2027, 18:00 h (la hora es opcional)
function formatearMomento(fecha, hora) {
  return hora ? `${formatearFecha(fecha)}, ${hora} h` : formatearFecha(fecha);
}

function crearMensaje(datos) {
  const lineas = [
    'Hola Tours TTC, me gustaría cotizar un viaje:',
    '',
    `Nombre: ${datos.nombre.trim()}`,
    `Origen: ${datos.origen.trim()}`,
    `Destino: ${datos.destino.trim()}`,
    `Pasajeros: ${datos.pasajeros}`,
    `Salida: ${formatearMomento(datos.salida, datos.horaSalida)}`,
    `Regreso: ${datos.regreso ? formatearMomento(datos.regreso, datos.horaRegreso) : 'Solo ida'}`
  ];
  if (datos.detalles.trim()) {
    lineas.push(`Movimientos y detalles: ${datos.detalles.trim()}`);
  }
  return lineas.join('\n');
}

function Cotizacion() {
  // Si llega desde Destinos, el destino ya viene escrito
  const [parametros] = useSearchParams();
  const [datos, setDatos] = useState({ ...DATOS_INICIALES, destino: parametros.get('destino') || '' });
  const [enlace, setEnlace] = useState('');
  const hoy = fechaDeHoy();

  const handleChange = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
    setEnlace('');
  };

  // El navegador solo llama a esta función si todos los campos son válidos
  const handleSubmit = (e) => {
    e.preventDefault();
    const url = linkWhatsApp(crearMensaje(datos));
    setEnlace(url);
    window.open(url, '_blank');
  };

  // Pide al menos un carácter que no sea espacio
  const texto = { type: 'text', required: true, pattern: '.*\\S.*', onChange: handleChange };

  return (
    <>
    <div className="bloque">
      <h2>Cotiza tu Viaje</h2>
      <form className="formulario-cotizacion" onSubmit={handleSubmit}>
        <div className="grid-form">
          <div className="campo">
            <label htmlFor="nombre">Nombre</label>
            <input {...texto} id="nombre" name="nombre" autoComplete="name" value={datos.nombre} />
          </div>
          <div className="campo">
            <label htmlFor="pasajeros">Número de pasajeros</label>
            <input type="number" id="pasajeros" name="pasajeros" min="1" required value={datos.pasajeros} onChange={handleChange} />
          </div>
          <div className="campo">
            <label htmlFor="origen">Lugar de origen</label>
            <input {...texto} id="origen" name="origen" value={datos.origen} />
          </div>
          <div className="campo">
            <label htmlFor="destino">Destino principal</label>
            <input {...texto} id="destino" name="destino" value={datos.destino} />
          </div>
          <div className="campo">
            <label htmlFor="salida">Fecha de salida</label>
            <input type="date" id="salida" name="salida" min={hoy} required value={datos.salida} onChange={handleChange} />
          </div>
          <div className="campo">
            <label htmlFor="horaSalida">Hora de salida (opcional)</label>
            <input type="time" id="horaSalida" name="horaSalida" value={datos.horaSalida} onChange={handleChange} />
          </div>
          <div className="campo">
            <label htmlFor="regreso">Fecha de regreso (vacía si es solo ida)</label>
            <input type="date" id="regreso" name="regreso" min={datos.salida || hoy} value={datos.regreso} onChange={handleChange} />
          </div>
          <div className="campo">
            <label htmlFor="horaRegreso">Hora de regreso (opcional)</label>
            <input type="time" id="horaRegreso" name="horaRegreso" value={datos.horaRegreso} onChange={handleChange} />
          </div>
        </div>
        <div className="campo">
          <label htmlFor="detalles">Movimientos durante el viaje y otros detalles (opcional)</label>
          <textarea
            id="detalles"
            name="detalles"
            placeholder="Itinerario, playas o lugares a visitar, paradas intermedias, hospedaje..."
            value={datos.detalles}
            onChange={handleChange}
          ></textarea>
        </div>
        <button type="submit" className="btn-whatsapp">Enviar por WhatsApp</button>
        <p className="aviso-formulario" role="status">
          {enlace ? (
            <>Falta un paso: presiona enviar en WhatsApp. ¿No se abrió? <a href={enlace} target="_blank" rel="noreferrer">Ábrelo aquí</a>.</>
          ) : (
            'Se abrirá WhatsApp con tu solicitud lista para enviar.'
          )}
        </p>
      </form>
    </div>
    <PreguntasFrecuentes />
    </>
  );
}

export default Cotizacion;
